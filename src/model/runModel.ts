/**
 * runModel: builds an agent-based model from a plain object, so a model can be written (or dragged together, as in taali)
 * without writing code. The keys of the object are the element types of the agent-based model syntax (space, edges,
 * kinds of agent, noticing, moving, connections, rule, turns, watching, ending, chance) and each section's "element" names
 * one of that type's elements. The numbers an element needs sit beside it. See docs/guide/config.html.
 *
 * It returns a handle: step() runs one step, reset() starts again, state() reads every agent, metrics() reads the numbers
 * the syntax's watching elements show, neighbours(id) says who an agent notices, and dispose() frees a small model.
 */
import { MovingAgent } from '../core/agents/MovingAgent';
import { Grid2D } from '../core/environment/Grid2D';
import { ContinuousSpace } from '../core/environment/ContinuousSpace';
import { NetworkManager, ConnectionType } from '../core/network/NetworkManager';
import { RandomScheduler } from '../core/scheduling/RandomScheduler';
import { SequentialScheduler } from '../core/scheduling/SequentialScheduler';
import { BehaviorTree, SelectorNode, SequenceNode, ConditionNode, ActionNode, NodeStatus } from '../core/behaviors/BehaviorTree';
import { MLAgent } from '../ml/MLAgent';
import { NSMnumTable, TensorFlowChooser, UNTRAINED_SEED } from '../ml/NSMnum';
import type { AgentAction } from '../ml/interfaces';
import { random, seedRandom } from '../utils/Random';
import type { Position } from '../types/core';

/** The elements each section of a config may name, as in the agent-based model syntax. */
export const MODEL_ELEMENTS: Readonly<Record<string, readonly string[]>> = {
  space: ['a grid of cells', 'an open plane', 'connections only'],
  edges: ['wrap round', 'bounce back', 'fall out'],
  'kinds of agent': ['one kind', 'two kinds', 'several kinds'],
  noticing: ['the eight cells around', 'the four cells around', 'anyone within a distance', 'those it is connected to'],
  moving: ['stays put', 'wanders', 'moves to an empty cell when unhappy', 'goes towards a place', 'keeps away from others'],
  connections: ['a ring', 'at random', 'to the nearest'],
  rule: ['too few like me, so I move', 'copy the majority', 'meet halfway', 'pass it on', 'rest when tired', 'a small model chooses'],
  turns: ['one by one, in a new random order each step', 'one by one, in the same order each step', 'all at once'],
  watching: ['the picture', 'a count of each kind over time', 'how mixed the neighbourhoods are', 'how far opinions are spread'],
  ending: ['runs until stopped', 'stops after a number of steps', 'stops when nothing changes'],
  chance: ['the same each run', 'different each run'],
};

/** One section of a config: the name of an element, and the numbers it needs. */
export type Section = { element: string } & Record<string, any>;

export interface KindConfig {
  name: string;
  count: number;
  /** The lowest and highest starting opinion, each between 0 and 1. Each agent starts with a number between them. */
  opinion?: [number, number];
  /** The lowest and highest starting energy, each between 0 and 100. */
  energy?: [number, number];
}

export interface ModelConfig {
  name?: string;
  space: Section;
  edges?: Section;
  'kinds of agent': { element: string; kinds: KindConfig[] };
  noticing?: Section;
  /** For each kind, by its name. */
  moving?: Record<string, Section>;
  connections?: Section;
  rule?: Array<Section & { kinds?: string[] }>;
  turns?: Section;
  watching?: Section[];
  ending?: Section;
  chance?: Section;
}

export interface AgentView {
  id: string;
  kind: string;
  /** The index of the kind among the kinds, in the order the config names them. */
  kindIndex: number;
  /** A grid: the column. A plane: the distance across. Connections only: a place from 0 to 1, for drawing. */
  x: number;
  /** A grid: the row. A plane: the distance down. Connections only: a place from 0 to 1, for drawing. */
  y: number;
  opinion: number;
  energy: number;
  resting: boolean;
  unhappy: boolean;
}

/** An agent as a small model reads it, with the plain facts a person keys it by. */
export interface SituationView {
  id: string;
  kind: string;
  /** The four numbers the model reads: where it is across and down (0 to 1), its opinion, and the share of its neighbours like it. */
  features: number[];
  energy: number;
  neighbours: number;
  likeNeighbours: number;
}

export interface ModelState {
  step: number;
  space: { kind: string; width: number; height: number };
  kinds: string[];
  agents: AgentView[];
  /** Pairs of positions in `agents`, each pair once. */
  links: Array<[number, number]>;
}

export interface ModelMetrics {
  step: number;
  population: number;
  counts: Record<string, number>;
  /** The share of an agent's neighbours that are of its own kind, averaged over agents that have neighbours. */
  mixed: number;
  /** The highest opinion minus the lowest. */
  spread: number;
  /** How many agents are below the threshold of a "too few like me" rule. */
  unhappy: number;
  /** How many agents changed their place, kind or opinion in the last step. */
  changed: number;
  ended: boolean;
}

export interface ModelHandle {
  /** Runs one step. Returns a promise to wait for when a small model chooses, and nothing otherwise. */
  step(): void | Promise<void>;
  reset(): void;
  state(): ModelState;
  metrics(): ModelMetrics;
  neighbours(id: string): string[];
  /** For a small model: each agent it covers as the model reads it, so a person can key it (see `keyingItems`). Empty with no small model. */
  situations(): SituationView[];
  dispose(): void;
  readonly ended: boolean;
  readonly config: ModelConfig;
}

const SECTIONS = ['name', 'space', 'edges', 'kinds of agent', 'noticing', 'moving', 'connections', 'rule', 'turns', 'watching', 'ending', 'chance'];
const SMALL_MODEL = 'a small model chooses';
const TOO_FEW = 'too few like me, so I move';
const EMPTY_CELL = 'moves to an empty cell when unhappy';
const CONNECTED = 'those it is connected to';
const EIGHT = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]] as const;
const FOUR = [[-1, 0], [1, 0], [0, -1], [0, 1]] as const;
// What a small model may do: one step up, down, left or right, or nothing. Its answers are places in this list.
const CHOICES: AgentAction[] = [
  { type: 'MOVE', parameters: { dx: 0, dy: -1 } },
  { type: 'MOVE', parameters: { dx: 0, dy: 1 } },
  { type: 'MOVE', parameters: { dx: -1, dy: 0 } },
  { type: 'MOVE', parameters: { dx: 1, dy: 0 } },
];
const WAIT: AgentAction = { type: 'CHANGE_PROPERTY', parameters: { property: 'waiting', absolute: 1 } };

const pos = (x: number, y: number): Position => ({ x, y }) as Position;
const num = (value: unknown, fallback: number): number => (typeof value === 'number' && Number.isFinite(value) ? value : fallback);
const between = (low: number, high: number): number => low + random() * (high - low);

class ModelAgent extends MovingAgent {
  index = 0;
  kindName = '';
  kindIndex = 0;
  opinion = 0;
  energy = 0;
  resting = false;
  unhappy = false;
  alive = true;
  /** For a model with no positions: where it is drawn, and how "to the nearest" measures. */
  layout = { x: 0, y: 0 };
  pending: AgentAction | null = null;
  tree: BehaviorTree | null = null;
}

/** An agent a small model reads from: it carries the numbers the model sees, and nothing of the space. */
class Twin extends MLAgent {}

interface Decision {
  kind?: string;
  opinion?: number;
  unhappy?: boolean;
}

export function runModel(config: ModelConfig): ModelHandle {
  validate(config);
  return new Model(config);
}

function fail(message: string): never {
  throw new Error(`runModel: ${message}`);
}

function validate(config: ModelConfig): void {
  for (const key of Object.keys(config)) if (!SECTIONS.includes(key)) fail(`'${key}' is not a section of an agent-based model (the sections are ${SECTIONS.join(', ')})`);
  const known = (section: string, element: unknown): void => {
    const names = MODEL_ELEMENTS[section];
    if (typeof element !== 'string' || !names?.includes(element)) fail(`'${String(element)}' is not an element of '${section}' (the elements are ${names?.join(', ')})`);
  };
  if (!config.space) fail("a model needs a 'space'");
  known('space', config.space.element);
  if (config.edges) known('edges', config.edges.element);
  const kinds = config['kinds of agent'];
  if (!kinds) fail("a model needs 'kinds of agent'");
  known('kinds of agent', kinds.element);
  const list = kinds.kinds ?? [];
  const wanted = { 'one kind': [1, 1], 'two kinds': [2, 2], 'several kinds': [3, 5] }[kinds.element] as [number, number];
  if (list.length < wanted[0] || list.length > wanted[1]) fail(`'${kinds.element}' needs ${wanted[0] === wanted[1] ? wanted[0] : `${wanted[0]} to ${wanted[1]}`} named kinds, and ${list.length} were given`);
  const names = new Set<string>();
  for (const kind of list) {
    if (!kind.name || names.has(kind.name)) fail(`each kind needs a name of its own ('${kind.name}')`);
    names.add(kind.name);
    if (!Number.isInteger(kind.count) || kind.count < 0) fail(`kind '${kind.name}' needs a whole number of agents`);
  }
  if (config.noticing) known('noticing', config.noticing.element);
  if (config.connections) known('connections', config.connections.element);
  if (config.turns) known('turns', config.turns.element);
  if (config.ending) known('ending', config.ending.element);
  if (config.chance) known('chance', config.chance.element);
  for (const w of config.watching ?? []) known('watching', w.element);

  const space = config.space.element;
  const noticing = config.noticing?.element;
  if (noticing && space === 'a grid of cells' && noticing === 'anyone within a distance') fail("'anyone within a distance' is for an open plane; a grid notices the cells around");
  if (noticing && space === 'an open plane' && (noticing === 'the eight cells around' || noticing === 'the four cells around')) fail(`'${noticing}' is for a grid of cells; an open plane notices anyone within a distance`);
  if (space === 'connections only' && noticing && noticing !== CONNECTED) fail(`with 'connections only', an agent can notice only those it is connected to, not '${noticing}'`);
  if (noticing === CONNECTED && !config.connections) fail("'those it is connected to' needs 'connections' to say who is linked to whom");
  if (space === 'connections only' && !config.connections) fail("'connections only' needs 'connections' to say who is linked to whom");

  for (const [name, section] of Object.entries(config.moving ?? {})) {
    if (!names.has(name)) fail(`'moving' names a kind '${name}' that is not one of the kinds`);
    known('moving', section.element);
    if (space === 'connections only' && section.element !== 'stays put') fail(`'${section.element}' needs places, and with 'connections only' there are none: an agent can only stay put`);
    if (section.element === EMPTY_CELL && space !== 'a grid of cells') fail(`'${EMPTY_CELL}' is for a grid of cells`);
    if (section.element === 'keeps away from others' && !noticing) fail("'keeps away from others' needs 'noticing' to say who counts as near");
  }
  const rules = config.rule ?? [];
  for (const rule of rules) {
    known('rule', rule.element);
    for (const k of rule.kinds ?? []) if (!names.has(k)) fail(`rule '${rule.element}' names a kind '${k}' that is not one of the kinds`);
    if (rule.element === 'pass it on' && rule.spreads !== undefined && !names.has(rule.spreads)) fail(`'pass it on' spreads '${rule.spreads}', which is not one of the kinds`);
    if (['too few like me, so I move', 'copy the majority', 'meet halfway', 'pass it on'].includes(rule.element) && !noticing) fail(`'${rule.element}' needs 'noticing' to say who counts as a neighbour`);
    if (rule.element === SMALL_MODEL) {
      for (const k of rule.kinds ?? [...names]) if (config.moving?.[k]) fail(`'${SMALL_MODEL}' already decides how '${k}' moves; leave 'moving' empty for it`);
      if (space === 'connections only') fail(`'${SMALL_MODEL}' chooses moves, and with 'connections only' there is nowhere to move`);
    }
  }
  const unhappyRule = rules.find((r) => r.element === TOO_FEW);
  if (unhappyRule) {
    const covered = unhappyRule.kinds ?? [...names];
    if (!covered.some((k) => config.moving?.[k]?.element === EMPTY_CELL)) fail(`'${TOO_FEW}' needs 'moving' to say '${EMPTY_CELL}' for at least one kind it covers`);
  }
  if (space === 'a grid of cells') {
    const width = num(config.space.width, 20), height = num(config.space.height, 20);
    const total = list.reduce((sum, k) => sum + k.count, 0);
    if (total > width * height) fail(`${total} agents cannot fit in ${width * height} cells`);
  }
}

class Model implements ModelHandle {
  private env: Grid2D | ContinuousSpace | null = null;
  private network = new NetworkManager({ maxConnections: 100000, enableAutoDecay: false });
  private agents: ModelAgent[] = [];
  private byId = new Map<string, ModelAgent>();
  private scheduler: RandomScheduler | SequentialScheduler = new RandomScheduler();
  private stepNumber = 0;
  private changedLast = 0;
  private finished = false;
  private ready: Promise<unknown> = Promise.resolve();
  private choosers: Array<{ dispose(): void }> = [];
  private twins = new Map<ModelAgent, Twin>();
  private readonly width: number;
  private readonly height: number;
  private readonly spaceKind: string;
  private readonly edges: string;
  private readonly kindNames: string[];

  constructor(readonly config: ModelConfig) {
    this.spaceKind = config.space.element;
    const grid = this.spaceKind === 'a grid of cells';
    this.width = Math.max(1, Math.floor(num(config.space.width, grid ? 20 : this.spaceKind === 'an open plane' ? 600 : 1)));
    this.height = Math.max(1, Math.floor(num(config.space.height, grid ? 20 : this.spaceKind === 'an open plane' ? 400 : 1)));
    this.edges = config.edges?.element ?? 'bounce back';
    this.kindNames = config['kinds of agent'].kinds.map((k) => k.name);
    this.build();
  }

  get ended(): boolean {
    return this.finished;
  }

  private get hasModel(): boolean {
    return (this.config.rule ?? []).some((r) => r.element === SMALL_MODEL);
  }

  // ---- building -------------------------------------------------------------------------------------------------------

  private build(): void {
    const { config } = this;
    if (config.chance?.element === 'the same each run') seedRandom(num(config.chance.seed, 1));
    else seedRandom(null);
    this.disposeModels();
    this.network = new NetworkManager({ maxConnections: 100000, enableAutoDecay: false });
    this.agents = [];
    this.byId = new Map();
    this.twins = new Map();
    this.stepNumber = 0;
    this.changedLast = 0;
    this.finished = false;
    this.scheduler = config.turns?.element === 'one by one, in the same order each step' ? new SequentialScheduler('creation') : new RandomScheduler();

    let cells: Array<{ row: number; col: number }> = [];
    if (this.spaceKind === 'a grid of cells') {
      this.env = new Grid2D({ width: this.width, height: this.height, boundaryType: 'absorbing', rows: this.height, cols: this.width, neighborhoodType: 'moore', allowMultipleOccupancy: false } as any);
      for (let row = 0; row < this.height; row++) for (let col = 0; col < this.width; col++) cells.push({ row, col });
      cells = this.shuffled(cells);
    } else if (this.spaceKind === 'an open plane') {
      this.env = new ContinuousSpace({ width: this.width, height: this.height, boundaryType: this.edges === 'wrap round' ? 'periodic' : 'reflective', enableSpatialIndex: true, maxObjectsPerNode: 10, maxTreeDepth: 6 } as any);
    } else {
      this.env = null;
    }

    let made = 0;
    config['kinds of agent'].kinds.forEach((kind, kindIndex) => {
      const [o1, o2] = kind.opinion ?? [0, 1];
      const [e1, e2] = kind.energy ?? [50, 100];
      for (let i = 0; i < kind.count; i++) {
        const id = `${kind.name}-${i}`;
        const agent = new ModelAgent(id, {}, pos(0, 0), { maxSpeed: num(config.moving?.[kind.name]?.speed, 2), friction: 0.9 });
        agent.index = made++;
        agent.kindName = kind.name;
        agent.kindIndex = kindIndex;
        agent.opinion = between(o1, o2);
        agent.energy = between(e1, e2);
        this.agents.push(agent);
        this.byId.set(id, agent);
      }
    });
    if (this.scheduler instanceof SequentialScheduler) this.scheduler.cacheCreationOrder(this.agents);

    if (this.env instanceof Grid2D) {
      this.agents.forEach((a, i) => this.env instanceof Grid2D && this.env.addAgent(a, this.env.gridToPosition(cells[i]!)));
    } else if (this.env instanceof ContinuousSpace) {
      for (const a of this.agents) this.env.addAgent(a, pos(random() * this.width, random() * this.height));
    }
    if (this.env === null) this.layOut();
    this.connect();
    if (this.config.rule?.some((r) => r.element === 'rest when tired')) for (const a of this.agents) a.tree = this.treeFor(a);
    if (this.hasModel) this.setUpModels();
  }

  private shuffled<T>(items: T[]): T[] {
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [items[i], items[j]] = [items[j]!, items[i]!];
    }
    return items;
  }

  private link(a: ModelAgent, b: ModelAgent): void {
    if (a === b) return;
    this.network.addConnection(a.id, b.id, ConnectionType.SUPPORTIVE, 0.5);
    this.network.addConnection(b.id, a.id, ConnectionType.SUPPORTIVE, 0.5);
  }

  /** Links agents by the config's 'connections' element. */
  private connect(): void {
    const section = this.config.connections;
    if (!section) return;
    const n = this.agents.length;
    const all = this.agents;
    if (section.element === 'a ring') {
      const reach = Math.max(1, Math.floor(num(section.reach, 2)));
      const shortcuts = num(section.shortcuts, 0);
      for (let i = 0; i < n; i++) {
        for (let k = 1; k <= reach; k++) {
          let to = (i + k) % n;
          if (shortcuts > 0 && random() < shortcuts) to = Math.floor(random() * n);
          this.link(all[i]!, all[to]!);
        }
      }
    } else if (section.element === 'at random') {
      const chance = num(section.chance, 0.1);
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (random() < chance) this.link(all[i]!, all[j]!);
    } else {
      const count = Math.max(1, Math.floor(num(section.count, 3)));
      for (const a of all) {
        const near = all.filter((o) => o !== a).map((o) => ({ o, d: this.distanceBetween(a, o) })).sort((p, q) => p.d - q.d).slice(0, count);
        for (const { o } of near) this.link(a, o);
      }
    }
  }

  private place(a: ModelAgent): { x: number; y: number } {
    if (this.env instanceof Grid2D) {
      const c = this.env.getAgentGridCoordinate(a);
      return { x: c?.col ?? 0, y: c?.row ?? 0 };
    }
    if (this.env instanceof ContinuousSpace) return { x: a.position.x, y: a.position.y };
    return a.layout;
  }

  private distanceBetween(a: ModelAgent, b: ModelAgent): number {
    const p = this.place(a), q = this.place(b);
    return Math.hypot(p.x - q.x, p.y - q.y);
  }

  /** With no space to stand in, a ring is drawn round a circle and other connections are scattered over a square. */
  private layOut(): void {
    const n = this.agents.length;
    this.agents.forEach((a, i) => {
      a.layout = this.config.connections?.element === 'a ring'
        ? { x: 0.5 + 0.42 * Math.cos((i / n) * Math.PI * 2 - Math.PI / 2), y: 0.5 + 0.42 * Math.sin((i / n) * Math.PI * 2 - Math.PI / 2) }
        : { x: random(), y: random() };
    });
  }

  // ---- who is near --------------------------------------------------------------------------------------------------------

  private cellAt(row: number, col: number): { row: number; col: number } | 'out' | null {
    if (row >= 0 && row < this.height && col >= 0 && col < this.width) return { row, col };
    if (this.edges === 'wrap round') return { row: (row + this.height) % this.height, col: (col + this.width) % this.width };
    return this.edges === 'fall out' ? 'out' : null;
  }

  private neighboursOf(a: ModelAgent): ModelAgent[] {
    const noticing = this.config.noticing?.element;
    if (!noticing || !a.alive) return [];
    if (noticing === CONNECTED) {
      const found: ModelAgent[] = [];
      for (const c of this.network.getConnections(a.id)) {
        const other = this.byId.get(c.target as string);
        if (other?.alive) found.push(other);
      }
      return found;
    }
    if (this.env instanceof Grid2D) {
      const here = this.env.getAgentGridCoordinate(a);
      if (!here) return [];
      const found: ModelAgent[] = [];
      const seen = new Set<ModelAgent>([a]);
      for (const [dr, dc] of noticing === 'the four cells around' ? FOUR : EIGHT) {
        const cell = this.cellAt(here.row + dr, here.col + dc);
        if (cell === null || cell === 'out') continue;
        for (const other of this.env.getAgentsAtCell(cell)) if (!seen.has(other as ModelAgent)) { seen.add(other as ModelAgent); found.push(other as ModelAgent); }
      }
      return found;
    }
    if (this.env instanceof ContinuousSpace) {
      const distance = num(this.config.noticing?.distance, 30);
      return this.env.findNeighbors(a.position, distance, { filterFn: (o: unknown) => o !== a } as any).items as ModelAgent[];
    }
    return [];
  }

  neighbours(id: string): string[] {
    const a = this.byId.get(id);
    return a ? this.neighboursOf(a).map((o) => o.id as string) : [];
  }

  private likeShare(a: ModelAgent, near: ModelAgent[]): number | null {
    if (near.length === 0) return null;
    return near.filter((o) => o.kindName === a.kindName).length / near.length;
  }

  // ---- rules ----------------------------------------------------------------------------------------------------------------

  private rulesFor(a: ModelAgent, element?: string): Array<Section & { kinds?: string[] }> {
    return (this.config.rule ?? []).filter((r) => (element === undefined || r.element === element) && (!r.kinds || r.kinds.includes(a.kindName)));
  }

  private decide(a: ModelAgent): Decision {
    const rules = this.rulesFor(a).filter((r) => r.element !== 'rest when tired' && r.element !== SMALL_MODEL);
    const decision: Decision = {};
    if (rules.length === 0) return decision;
    const near = this.neighboursOf(a);
    for (const rule of rules) {
      if (rule.element === TOO_FEW) {
        const share = this.likeShare(a, near);
        decision.unhappy = share !== null && share < num(rule.threshold, 0.4);
      } else if (rule.element === 'copy the majority') {
        const tally = new Map<string, number>();
        for (const o of near) tally.set(o.kindName, (tally.get(o.kindName) ?? 0) + 1);
        const top = Math.max(0, ...tally.values());
        const leaders = [...tally].filter(([, n]) => n === top).map(([k]) => k);
        if (top > 0 && !leaders.includes(a.kindName)) decision.kind = leaders[Math.floor(random() * leaders.length)]!;
      } else if (rule.element === 'meet halfway') {
        const tolerance = num(rule.tolerance, 0.3);
        const close = near.filter((o) => Math.abs(o.opinion - a.opinion) <= tolerance);
        if (close.length > 0) {
          const mean = close.reduce((sum, o) => sum + o.opinion, 0) / close.length;
          decision.opinion = a.opinion + num(rule.pull, 0.5) * (mean - a.opinion);
        }
      } else if (rule.element === 'pass it on') {
        const spreads = (rule.spreads as string | undefined) ?? this.kindNames[0]!;
        const carriers = near.filter((o) => o.kindName === spreads).length;
        if (a.kindName !== spreads && carriers > 0 && random() < 1 - Math.pow(1 - num(rule.chance, 0.5), carriers)) decision.kind = spreads;
      }
    }
    return decision;
  }

  private settle(a: ModelAgent, d: Decision): void {
    if (d.kind !== undefined && d.kind !== a.kindName) {
      a.kindName = d.kind;
      a.kindIndex = this.kindNames.indexOf(d.kind);
      this.changedLast++;
    }
    if (d.opinion !== undefined && Math.abs(d.opinion - a.opinion) > 1e-9) {
      a.opinion = d.opinion;
      this.changedLast++;
    }
    if (d.unhappy !== undefined) a.unhappy = d.unhappy;
  }

  // ---- moving ---------------------------------------------------------------------------------------------------------------

  private treeFor(a: ModelAgent): BehaviorTree {
    const rest = (): Section | undefined => this.rulesFor(a, 'rest when tired')[0];
    const resting = new SequenceNode('rest')
      .addChild(new ConditionNode('tired?', () => {
        const r = rest();
        return r !== undefined && (a.resting || a.energy < num(r.tired, 20));
      }))
      .addChild(new ActionNode('rest', () => {
        const r = rest()!;
        a.resting = true;
        a.energy = Math.min(100, a.energy + num(r.recovery, 1.5));
        if (a.energy >= num(r.rested, 80)) { a.resting = false; return NodeStatus.SUCCESS; }
        return NodeStatus.RUNNING;
      }));
    const move = new ActionNode('move', () => {
      a.resting = false;
      this.move(a);
      const r = rest();
      if (r) a.energy = Math.max(0, a.energy - num(r.spend, 0.3));
      return NodeStatus.SUCCESS;
    });
    return new BehaviorTree(new SelectorNode('root').addChild(resting).addChild(move));
  }

  private act(a: ModelAgent): void {
    const before = this.place(a);
    if (a.tree && this.rulesFor(a, 'rest when tired').length > 0) a.tree.execute(a);
    else this.move(a);
    if (!a.alive) { this.changedLast++; return; }
    const after = this.place(a);
    if (before.x !== after.x || before.y !== after.y) this.changedLast++;
  }

  private remove(a: ModelAgent): void {
    a.alive = false;
    this.env?.removeAgent(a);
  }

  private move(a: ModelAgent): void {
    const model = this.config.moving?.[a.kindName] ?? (a.pending ? { element: SMALL_MODEL } : undefined);
    if (!model || model.element === 'stays put') return;
    if (this.env instanceof Grid2D) this.moveOnGrid(a, this.env, model);
    else if (this.env instanceof ContinuousSpace) this.moveOnPlane(a, this.env, model);
  }

  /** The cell one step from here, or 'out' when it is over the border and agents fall out, or null when there is none. */
  private stepFrom(a: ModelAgent, dr: number, dc: number): { row: number; col: number } | 'out' | null {
    const here = (this.env as Grid2D).getAgentGridCoordinate(a)!;
    return this.cellAt(here.row + dr, here.col + dc);
  }

  private moveOnGrid(a: ModelAgent, grid: Grid2D, how: Section): void {
    const go = (cell: { row: number; col: number } | 'out' | null): void => {
      if (cell === 'out') this.remove(a);
      else if (cell && grid.canPlaceAgent(cell)) grid.placeAgentAtCell(a, cell);
    };
    const wander = (): void => {
      const [dr, dc] = EIGHT[Math.floor(random() * EIGHT.length)]!;
      go(this.stepFrom(a, dr, dc));
    };
    if (how.element === SMALL_MODEL) {
      const action = a.pending;
      a.pending = null;
      if (action?.type === 'MOVE') go(this.stepFrom(a, num(action.parameters.dy, 0), num(action.parameters.dx, 0)));
    } else if (how.element === 'wanders') {
      wander();
    } else if (how.element === EMPTY_CELL) {
      if (!a.unhappy) return;
      const empty = grid.getEmptyCells();
      if (empty.length > 0) grid.placeAgentAtCell(a, empty[Math.floor(random() * empty.length)]!);
    } else if (how.element === 'goes towards a place') {
      const here = grid.getAgentGridCoordinate(a)!;
      const target = { row: Math.round(num(how.y, 0.5) * (this.height - 1)), col: Math.round(num(how.x, 0.5) * (this.width - 1)) };
      const gap = (r: number, c: number): number => Math.hypot(r - target.row, c - target.col);
      if (how.reach !== undefined && gap(here.row, here.col) > num(how.reach, Infinity)) return wander();
      let best: { row: number; col: number } | null = null;
      let bestGap = gap(here.row, here.col);
      for (const [dr, dc] of EIGHT) {
        const cell = this.cellAt(here.row + dr, here.col + dc);
        if (cell === 'out') { if (gap(here.row + dr, here.col + dc) < bestGap) { this.remove(a); return; } continue; }
        if (cell && grid.canPlaceAgent(cell) && gap(cell.row, cell.col) < bestGap) { best = cell; bestGap = gap(cell.row, cell.col); }
      }
      if (best) grid.placeAgentAtCell(a, best);
    } else if (how.element === 'keeps away from others') {
      const here = grid.getAgentGridCoordinate(a)!;
      const crowd = (row: number, col: number): number => {
        let n = 0;
        for (const [dr, dc] of EIGHT) {
          const c = this.cellAt(row + dr, col + dc);
          if (c && c !== 'out') n += grid.getAgentsAtCell(c).filter((o) => o !== a).length;
        }
        return n;
      };
      let best = crowd(here.row, here.col);
      let options: Array<{ row: number; col: number }> = [];
      for (const [dr, dc] of EIGHT) {
        const cell = this.cellAt(here.row + dr, here.col + dc);
        if (!cell || cell === 'out' || !grid.canPlaceAgent(cell)) continue;
        const n = crowd(cell.row, cell.col);
        if (n < best) { best = n; options = [cell]; } else if (n === best && options.length > 0) options.push(cell);
      }
      if (options.length > 0) grid.placeAgentAtCell(a, options[Math.floor(random() * options.length)]!);
    }
  }

  private moveOnPlane(a: ModelAgent, space: ContinuousSpace, how: Section): void {
    const strength = num(how.strength, 0.5);
    if (how.element === SMALL_MODEL) {
      const action = a.pending;
      a.pending = null;
      if (action?.type !== 'MOVE') return;
      const stride = num(this.config.rule?.find((r) => r.element === SMALL_MODEL)?.stride, 5);
      a.setPosition(pos(a.position.x + num(action.parameters.dx, 0) * stride, a.position.y + num(action.parameters.dy, 0) * stride));
    } else if (how.element === 'wanders') {
      a.wander(strength);
      a.step();
    } else if (how.element === 'goes towards a place') {
      const target = pos(num(how.x, 0.5) * this.width, num(how.y, 0.5) * this.height);
      if (how.reach !== undefined && space.distance(a.position, target) > num(how.reach, Infinity)) a.wander(0.3);
      else a.moveToward(target, strength);
      a.step();
    } else if (how.element === 'keeps away from others') {
      for (const o of this.neighboursOf(a)) a.moveAway(o.position, strength);
      a.step();
    }
    this.keepOnPlane(a, space);
  }

  private keepOnPlane(a: ModelAgent, space: ContinuousSpace): void {
    const { x, y } = a.position;
    if (this.edges === 'fall out' && (x < 0 || x > this.width || y < 0 || y > this.height)) this.remove(a);
    else space.moveAgent(a, a.position);
  }

  // ---- stepping -----------------------------------------------------------------------------------------------------------------

  private order(): ModelAgent[] {
    return this.scheduler.schedule(this.agents.filter((a) => a.alive)) as ModelAgent[];
  }

  private finishStep(): void {
    this.stepNumber++;
    const ending = this.config.ending;
    if (ending?.element === 'stops after a number of steps' && this.stepNumber >= num(ending.steps, 100)) this.finished = true;
    if (ending?.element === 'stops when nothing changes' && this.changedLast === 0) this.finished = true;
  }

  step(): void | Promise<void> {
    if (this.hasModel) return this.stepWithModels();
    if (this.finished) return;
    this.changedLast = 0;
    const order = this.order();
    if (this.config.turns?.element === 'all at once') {
      const decisions = order.map((a) => this.decide(a));
      order.forEach((a, i) => this.settle(a, decisions[i]!));
      for (const a of order) if (a.alive) this.act(a);
    } else {
      for (const a of order) {
        if (!a.alive) continue;
        this.settle(a, this.decide(a));
        this.act(a);
      }
    }
    this.finishStep();
  }

  private async stepWithModels(): Promise<void> {
    if (this.finished) return;
    await this.ready;
    this.changedLast = 0;
    const order = this.order();
    const together = this.config.turns?.element === 'all at once';
    const decisions = together ? order.map((a) => this.decide(a)) : [];
    const choices = together ? await Promise.all(order.map((a) => this.choose(a))) : [];
    if (together) {
      order.forEach((a, i) => { this.settle(a, decisions[i]!); a.pending = choices[i] ?? null; });
      for (const a of order) if (a.alive) this.act(a);
    } else {
      for (const a of order) {
        if (!a.alive) continue;
        this.settle(a, this.decide(a));
        a.pending = await this.choose(a);
        this.act(a);
      }
    }
    this.finishStep();
  }

  // ---- a small model chooses ---------------------------------------------------------------------------------------------------

  private setUpModels(): void {
    const rows = [] as ConstructorParameters<typeof NSMnumTable>[0];
    const covered = new Set<string>();
    for (const rule of (this.config.rule ?? []).filter((r) => r.element === SMALL_MODEL)) {
      for (const kind of rule.kinds ?? this.kindNames) {
        if (covered.has(kind)) continue;
        covered.add(kind);
        // Untrained (no `weights`): its answers come from seeded weights that mean nothing. A trained one has the weights a person's keys made.
        const net = TensorFlowChooser.create(4, CHOICES.length, UNTRAINED_SEED);
        const chooser = new TensorFlowChooser(net, (state) => [state.properties.px ?? 0, state.properties.py ?? 0, state.properties.opinion ?? 0, state.properties.like ?? 0], num(rule.threshold, 0));
        if (rule.weights !== undefined) {
          try { chooser.setWeights(rule.weights as number[][]); } catch (e) { fail(`'${SMALL_MODEL}': ${(e as Error).message}`); }
        }
        this.choosers.push(chooser);
        rows.push({ kind, model: chooser, actions: CHOICES, none: WAIT });
      }
    }
    const twins: Twin[] = [];
    for (const a of this.agents) {
      if (!covered.has(a.kindName)) continue;
      const twin = new Twin(`${a.id}-twin` as any, { kind: a.kindName } as any);
      this.twins.set(a, twin);
      twins.push(twin);
    }
    const table = new NSMnumTable(rows);
    this.ready = table.assign(twins);
  }

  /** The four numbers a small model reads for an agent. */
  private features(a: ModelAgent, near: ModelAgent[]): number[] {
    const here = this.place(a);
    const grid = this.spaceKind === 'a grid of cells';
    return [here.x / Math.max(1, grid ? this.width - 1 : this.width), here.y / Math.max(1, grid ? this.height - 1 : this.height), a.opinion, this.likeShare(a, near) ?? 0];
  }

  situations(): SituationView[] {
    if (!this.hasModel) return [];
    return this.agents.filter((a) => a.alive && this.twins.has(a)).map((a) => {
      const near = this.neighboursOf(a);
      return { id: a.id as string, kind: a.kindName, features: this.features(a, near), energy: a.energy, neighbours: near.length, likeNeighbours: near.filter((o) => o.kindName === a.kindName).length };
    });
  }

  private async choose(a: ModelAgent): Promise<AgentAction | null> {
    const twin = this.twins.get(a);
    if (!twin) return null;
    const [px, py, opinion, like] = this.features(a, this.neighboursOf(a)) as [number, number, number, number];
    twin.setProperty('kind', a.kindName);
    twin.setProperty('px', px);
    twin.setProperty('py', py);
    twin.setProperty('opinion', opinion);
    twin.setProperty('like', like);
    let action: AgentAction | null = null;
    const take = ({ action: got }: { action: AgentAction }): void => { action = got; };
    twin.once('mlPrediction', take);
    twin.once('fallbackUsed', take);
    await twin.step();
    twin.off('mlPrediction', take);
    twin.off('fallbackUsed', take);
    return action;
  }

  private disposeModels(): void {
    for (const c of this.choosers) c.dispose();
    this.choosers = [];
  }

  dispose(): void {
    this.disposeModels();
  }

  // ---- reading --------------------------------------------------------------------------------------------------------------------

  reset(): void {
    this.build();
  }

  state(): ModelState {
    const alive = this.agents.filter((a) => a.alive);
    const index = new Map(alive.map((a, i) => [a.id as string, i]));
    const links: Array<[number, number]> = [];
    if (this.config.connections) {
      for (const c of this.network.getAllConnections()) {
        const from = index.get(c.source as string), to = index.get(c.target as string);
        if (from !== undefined && to !== undefined && from < to) links.push([from, to]);
      }
    }
    return {
      step: this.stepNumber,
      space: { kind: this.spaceKind, width: this.width, height: this.height },
      kinds: [...this.kindNames],
      links,
      agents: alive.map((a) => ({ id: a.id as string, kind: a.kindName, kindIndex: a.kindIndex, ...this.place(a), opinion: a.opinion, energy: a.energy, resting: a.resting, unhappy: a.unhappy })),
    };
  }

  metrics(): ModelMetrics {
    const alive = this.agents.filter((a) => a.alive);
    const counts: Record<string, number> = {};
    for (const name of this.kindNames) counts[name] = 0;
    for (const a of alive) counts[a.kindName] = (counts[a.kindName] ?? 0) + 1;
    let shares = 0, sharing = 0, unhappy = 0;
    const needsShares = this.config.noticing !== undefined;
    for (const a of alive) {
      if (!needsShares) break;
      const share = this.likeShare(a, this.neighboursOf(a));
      if (share !== null) { shares += share; sharing++; }
      const rule = this.rulesFor(a, TOO_FEW)[0];
      if (rule && share !== null && share < num(rule.threshold, 0.4)) unhappy++;
    }
    const opinions = alive.map((a) => a.opinion);
    return {
      step: this.stepNumber,
      population: alive.length,
      counts,
      mixed: sharing ? shares / sharing : 0,
      spread: opinions.length ? Math.max(...opinions) - Math.min(...opinions) : 0,
      unhappy,
      changed: this.changedLast,
      ended: this.finished,
    };
  }
}
