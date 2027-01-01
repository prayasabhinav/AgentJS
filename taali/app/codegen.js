// generateCode(config): the model a student put together in taali, written out as plain AgentJS JavaScript.
// It uses only what AgentJS exports (classes, a scheduler, a network, a behaviour tree), written as explicit calls, and
// never calls runModel or anything of taali's. Rule logic AgentJS does not export is written out inline as small functions.
// One function, no page: app.js shows its text, saves it, and wraps it in a web page. The numbers are the same defaults
// that runModel uses, so a model and its code run the same steps from the same seed.

const num = (v, d) => (typeof v === 'number' && Number.isFinite(v) ? v : d);
const q = (s) => JSON.stringify(s);
const EIGHT = '[[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]]';
const FOUR = '[[-1, 0], [1, 0], [0, -1], [0, 1]]';

export function generateCode(config, how = 'module') {
  const space = config.space.element;
  const grid = space === 'a grid of cells', plane = space === 'an open plane', net = space === 'connections only';
  const kinds = config['kinds of agent'].kinds;
  const kindNames = kinds.map((k) => k.name);
  const idx = (name) => kindNames.indexOf(name);
  const rules = config.rule ?? [];
  const noticing = config.noticing?.element;
  const edges = config.edges?.element ?? 'bounce back';
  const turns = config.turns?.element ?? 'one by one, in a new random order each step';
  const ending = config.ending;
  const seeded = config.chance?.element === 'the same each run';
  const conn = config.connections;
  const W = Math.max(1, Math.floor(num(config.space.width, grid ? 20 : plane ? 600 : 1)));
  const H = Math.max(1, Math.floor(num(config.space.height, grid ? 20 : plane ? 400 : 1)));
  const rule = (el) => rules.filter((r) => r.element === el);
  const has = (el) => rules.some((r) => r.element === el);
  const tooFew = has('too few like me, so I move'), copy = has('copy the majority'), halfway = has('meet halfway'), pass = has('pass it on');
  const rest = has('rest when tired'), small = has('a small model chooses');
  const trainedOn = small ? rules.find((r) => r.element === 'a small model chooses') : null;   // its weights, when keys have trained it
  const weighted = Boolean(trainedOn?.weights);
  const moves = config.moving ?? {};
  const moverOf = (k) => moves[k]?.element;
  const usesMover = (el) => kindNames.some((k) => moverOf(k) === el);
  const keepsAway = usesMover('keeps away from others'), toward = usesMover('goes towards a place');
  const wanders = usesMover('wanders'), emptyCell = usesMover('moves to an empty cell when unhappy');
  const needsNear = noticing !== undefined;
  const fallsOut = edges === 'fall out';
  const scope = (r) => (r.kinds ? 'if (' + r.kinds.map((k) => 'm.kindIndex === ' + idx(k)).join(' || ') + ') ' : '');
  const out = [];
  const add = (...lines) => out.push(...lines);

  // ---- imports ----------------------------------------------------------------------------------------------------
  const names = ['MovingAgent'];
  if (grid) names.push('Grid2D'); if (plane) names.push('ContinuousSpace');
  if (conn) names.push('NetworkManager', 'ConnectionType');
  names.push(turns === 'one by one, in the same order each step' ? 'SequentialScheduler' : 'RandomScheduler');
  if (rest) names.push('BehaviorTree', 'SelectorNode', 'SequenceNode', 'ConditionNode', 'ActionNode', 'NodeStatus');
  if (small) names.push('MLAgent', 'NSMnumTable', 'TensorFlowChooser');
  if (seeded) names.push('seedRandom', 'random');
  if (how === 'module') {
    add('// ' + (config.name || 'A model'),
      '// An agent-based model: many agents, each following simple rules of its own, in a shared space, step after step.',
      '// Made in taali, from the blocks you chose. You do not need to know how to code to read it.',
      '// Every line that starts with // is a note for you: it says what a part is, which block it came from',
      '// (the words after "block:") and which numbers you can change, and what changing each one does.',
      '// HOW TO RUN IT: the saved web page (the .html file) already runs all of this code, so open that in a browser.',
      '// To use this file by itself, put it in a web page of your own that has a canvas (a drawing area), load it as a module,',
      '// and after each step() read state() to draw the agents. AgentJS is the code library that does the heavy lifting;',
      '// load it with "npm install @prayas_abhinav/agentjs-core", or from a pinned address such as',
      '// https://cdn.jsdelivr.net/npm/@prayas_abhinav/agentjs-core@__AGENTJS__/dist/index.es.js.',   // the build writes in the version taali ships with
      ...(weighted ? ['// This trained model uses TensorFlowChooser.setWeights and a seeded TensorFlowChooser.create, which AgentJS has after 1.3.0; the saved web page has its own copy of the library and needs neither.'] : []),
      '', 'import { ' + names.join(', ') + " } from '@prayas_abhinav/agentjs-core';", '');
  } else {
    add('// ' + (config.name || 'A model') + ': an agent-based model written out as plain code, from the blocks you chose.',
      '// Lines that start with // are notes for you: what each part is, which block it came from (after "block:"),',
      '// and which numbers you can change. AgentJS, the code library that does the heavy lifting, is already inside this page.',
      'const { ' + names.join(', ') + ' } = AgentJS;', '');
  }
  if (!seeded) add('// CHANCE: ' + (config.chance ? config.chance.element + ' (block: ' + config.chance.element + ')' : 'different each run') + '. Every random choice differs each time you run it.', 'const random = () => Math.random();', '');

  // ---- numbers ------------------------------------------------------------------------------------------------------
  add('// ---- THE NUMBERS: the sliders you set. Change one, save, and run again to see what it does. ----', '');
  add('// KINDS OF AGENT: ' + config['kinds of agent'].element + ' (block: ' + config['kinds of agent'].element + ').',
    '// Each line below is one group of agents: its name, how many agents it has (count), the lowest and highest opinion an',
    '// agent in it starts with (0 to 1), the lowest and highest energy (0 to 100), and speed, how fast it can move on an open plane.',
    '// Raise a count for a bigger crowd; make the two ends of opinion or energy the same to start every agent alike.');
  add('const KINDS = [');
  kinds.forEach((k) => add('  { name: ' + q(k.name) + ', count: ' + num(k.count, 100) + ', opinion: ' + JSON.stringify(k.opinion ?? [0, 1]) + ', energy: ' + JSON.stringify(k.energy ?? [50, 100]) + ', speed: ' + num(moves[k.name]?.speed, 2) + ' },'));
  add('];');
  if (grid) add('', '// SPACE: a grid of cells, ' + W + ' across and ' + H + ' down. (block: a grid of cells)', '// Each agent stands in one cell. Raise WIDTH or HEIGHT for more room; there must be at least as many cells as agents.', 'const WIDTH = ' + W + ', HEIGHT = ' + H + ';');
  if (plane) add('', '// SPACE: an open plane, ' + W + ' wide and ' + H + ' high. (block: an open plane)', '// Agents can stand anywhere on it and move by any amount. Raise WIDTH or HEIGHT for more room.', 'const WIDTH = ' + W + ', HEIGHT = ' + H + ';');
  if (net) add('', '// SPACE: connections only. (block: connections only)', '// There is no place to stand: agents are linked to some others, and only those links matter.');
  if (grid || plane) add('', '// EDGES: what happens when an agent reaches the border. (block: ' + edges + (config.edges ? '' : ', the one used when no block is chosen') + ')',
    '// "wrap round" puts it back on the other side, "bounce back" turns it round, "fall out" takes it out of the model.', 'const EDGES = ' + q(edges) + ';');
  if (noticing === 'anyone within a distance') add('', '// NOTICING: anyone within a distance. (block: anyone within a distance)', '// DISTANCE is how far away an agent can see others. Raise it and every agent has more neighbours.', 'const DISTANCE = ' + num(config.noticing.distance, 30) + ';');
  if (seeded) add('', '// CHANCE: the same each run. (block: the same each run)', '// SEED is the number every random choice starts from. The same number gives the same run each time; change it for a different run.', 'const SEED = ' + num(config.chance.seed, 1) + ';');
  if (ending?.element === 'stops after a number of steps') add('', '// ENDING: stops after a number of steps. (block: stops after a number of steps)', '// LAST_STEP is how many steps the model runs before it stops by itself. Raise it for a longer run.', 'const LAST_STEP = ' + num(ending.steps, 100) + ';');
  if (weighted) {
    const words = ['up', 'down', 'left', 'right'];
    const scores = trainedOn.measured;
    add('', '// RULE: a small model chooses, trained. (block: a small model chooses)',
      '// WEIGHTS are what the small model learned from the keys below and nothing else: a kernel and a bias for each of its two layers.',
      '// They are saved to five places, and the model reads four numbers (across, down, opinion, the share of its neighbours like it) and answers only with a place in the list of moves, or none.',
      ...(scores ? ['// Measured on keys held out of training: it agreed with ' + Math.round(scores.trained * 100) + '% of them; always answering the commonest key would agree with ' + Math.round(scores.majority * 100) + '%, and an untrained model with ' + Math.round(scores.untrained * 100) + '%.'] : []),
      'const WEIGHTS = ' + JSON.stringify(trainedOn.weights) + ';',
      '//', '// KEYS: the situations the keys were given for, and the key for each (' + (trainedOn.keys ?? []).length + ' in all). Nothing here is read when the model runs; it says what the weights rest on.');
    for (const k of trainedOn.keys ?? []) {
      const [across, down, opinion, like] = k.features;
      add('//   across ' + across.toFixed(2) + ', down ' + down.toFixed(2) + ', opinion ' + opinion.toFixed(2) + ', share of neighbours like me ' + like.toFixed(2) + ' -> ' + (k.key === 0 ? 'none' : words[k.key - 1]));
    }
  }
  add('', '// between(low, high) gives a random number from low to high. It is used to give each agent its own opinion and energy.', 'const between = (low, high) => low + random() * (high - low);', '');

  // ---- the agent ----------------------------------------------------------------------------------------------------
  add('// ---- KINDS OF AGENT, continued: the agent itself ----',
    '// A "class" is a blueprint. Every agent in this model is made from the blueprint below, called Member.',
    '// It remembers which group it belongs to (kindIndex: 0 is the first line of KINDS, 1 the second), its opinion, its energy,',
    '// and a few yes-or-no facts the rules use (resting, unhappy, alive).',
    'class Member extends MovingAgent {',
    '  constructor(id, kindIndex, opinion, energy) {',
    '    super(id, {}, { x: 0, y: 0 }, { maxSpeed: KINDS[kindIndex].speed, friction: 0.9 });',
    '    this.kindIndex = kindIndex;   // which of the KINDS it belongs to; rules may change it',
    '    this.opinion = opinion;',
    '    this.energy = energy;',
    '    this.resting = false;',
    '    this.unhappy = false;',
    '    this.alive = true;',
    ...(small ? ['    this.choice = null;   // the move a small model chose for this step'] : []),
    ...(net ? ['    this.layout = { x: 0, y: 0 };   // with no space to stand in, where it is drawn'] : []),
    ...(rest ? ['    this.tree = null;   // its behaviour tree'] : []),
    '  }',
    '  get kind() { return KINDS[this.kindIndex].name; }',
    '}', '');
  add('// These hold the model while it runs: where agents stand (space), who is linked to whom (network), the agents (members),',
    '// the order they act in (scheduler), how many steps have run, how many agents changed in the last step, and whether it has ended.');
  add('let ' + [grid || plane ? 'space' : null, conn ? 'network' : null, 'scheduler', 'members', 'byId', 'stepNumber', 'changed', 'finished', small ? 'ready' : null, small ? 'twins' : null].filter(Boolean).join(', ') + ';', '');

  // ---- build ----------------------------------------------------------------------------------------------------------
  add('// ---- BUILD: makes the space, the agents and the connections. It runs once at the start, and again each time you press Reset. ----', '// A "function" is a named set of steps that can be run when needed.', 'function build() {');
  if (seeded) add('  // CHANCE: fix the starting point of every random choice, so the run is the same each time.');
  if (seeded) add('  seedRandom(SEED);');
  add('  members = [];', '  byId = new Map();', '  stepNumber = 0;', '  changed = 0;', '  finished = false;');
  if (conn) add('  network = new NetworkManager({ maxConnections: 100000, enableAutoDecay: false });');
  add('  // TURNS: ' + turns + '. (block: ' + turns + ')', '  // The scheduler is what decides the order agents act in.');
  add('  scheduler = ' + (turns === 'one by one, in the same order each step' ? "new SequentialScheduler('creation');" : 'new RandomScheduler();'));
  add('  // SPACE: make the ' + (grid ? 'grid' : plane ? 'plane' : 'model') + ', then place the agents in it.');
  if (grid) {
    add('  space = new Grid2D({ width: WIDTH, height: HEIGHT, boundaryType: \'absorbing\', rows: HEIGHT, cols: WIDTH, neighborhoodType: \'moore\', allowMultipleOccupancy: false });',
      '  const cells = [];', '  for (let row = 0; row < HEIGHT; row++) for (let col = 0; col < WIDTH; col++) cells.push({ row, col });',
      '  for (let i = cells.length - 1; i > 0; i--) {   // shuffle the cells, so agents start in random places',
      '    const j = Math.floor(random() * (i + 1));', '    [cells[i], cells[j]] = [cells[j], cells[i]];', '  }');
  } else if (plane) {
    add('  space = new ContinuousSpace({ width: WIDTH, height: HEIGHT, boundaryType: ' + (edges === 'wrap round' ? "'periodic'" : "'reflective'") + ', enableSpatialIndex: true, maxObjectsPerNode: 10, maxTreeDepth: 6 });');
  }
  add('  // KINDS OF AGENT: make the agents of each group, each with its own opinion and energy.', '  KINDS.forEach((kind, kindIndex) => {', '    for (let i = 0; i < kind.count; i++) {', '      const opinion = between(kind.opinion[0], kind.opinion[1]);', '      const energy = between(kind.energy[0], kind.energy[1]);',
    '      const member = new Member(kind.name + \'-\' + i, kindIndex, opinion, energy);', '      members.push(member);', '      byId.set(member.id, member);', '    }', '  });');
  if (turns === 'one by one, in the same order each step') add('  scheduler.cacheCreationOrder(members);');
  if (grid) add('  members.forEach((m, i) => space.addAgent(m, space.gridToPosition(cells[i])));');
  else if (plane) add('  for (const m of members) space.addAgent(m, { x: random() * WIDTH, y: random() * HEIGHT });');
  else if (net) {
    add('  members.forEach((m, i) => {   // with connections only there is no space: a ring is drawn round a circle, the rest over a square');
    if (conn?.element === 'a ring') add('    const turn = (i / members.length) * Math.PI * 2 - Math.PI / 2;', '    m.layout = { x: 0.5 + 0.42 * Math.cos(turn), y: 0.5 + 0.42 * Math.sin(turn) };');
    else add('    m.layout = { x: random(), y: random() };');
    add('  });');
  }
  if (conn) {
    add('  // CONNECTIONS: ' + conn.element + '. (block: ' + conn.element + ')', '  // A network is a list of links between agents. link() joins two agents both ways.',
      '  const link = (a, b) => {', '    if (a === b) return;', '    network.addConnection(a.id, b.id, ConnectionType.SUPPORTIVE, 0.5);', '    network.addConnection(b.id, a.id, ConnectionType.SUPPORTIVE, 0.5);', '  };',
      '  const n = members.length;');
    if (conn.element === 'a ring') {
      add('  const REACH = ' + Math.max(1, Math.floor(num(conn.reach, 2))) + ', SHORTCUTS = ' + num(conn.shortcuts, 0) + ';   // each is linked to the next REACH round the ring (raise it for more links); SHORTCUTS is the chance a link is rewired to anyone, which shortens the distance between far-apart agents',
        '  for (let i = 0; i < n; i++) {', '    for (let k = 1; k <= REACH; k++) {', '      let to = (i + k) % n;',
        '      if (SHORTCUTS > 0 && random() < SHORTCUTS) to = Math.floor(random() * n);', '      link(members[i], members[to]);', '    }', '  }');
    } else if (conn.element === 'at random') {
      add('  const CHANCE = ' + num(conn.chance, 0.1) + ';   // CHANCE of a link between any two agents: raise it for more links', '  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (random() < CHANCE) link(members[i], members[j]);');
    } else {
      add('  const NEAREST = ' + Math.max(1, Math.floor(num(conn.count, 3))) + ';   // each agent is linked to this many of the agents nearest it: raise it for more links',
        '  for (const m of members) {', '    const here = place(m);', '    const nearest = members.filter((o) => o !== m)',
        '      .map((o) => ({ o, d: Math.hypot(place(o).x - here.x, place(o).y - here.y) }))', '      .sort((p, q) => p.d - q.d).slice(0, NEAREST);', '    for (const { o } of nearest) link(m, o);', '  }');
    }
  }
  if (rest) add('  // RULE: rest when tired. Give every agent its own behaviour tree (set out below).', '  for (const m of members) m.tree = makeTree(m);');
  if (small) {
    const mr = rule('a small model chooses');
    add('  // RULE: a small model chooses. (block: a small model chooses) ' + (weighted ? 'It was trained on keys a person gave, and its WEIGHTS are above.' : 'It is untrained, so its answers come from seeded weights and mean nothing.'),
      '  // ' + (weighted ? 'It' : 'A real one is trained on your own keys. It') + ' answers only with a place in this list, or none, and the code below makes the move.',
      '  const rows = [];', '  const covered = new Set();');
    const cov = [...new Set(mr.flatMap((r) => (r.kinds ?? kindNames).map(idx)))];
    add('  for (const kindIndex of ' + JSON.stringify(cov) + ') {', '    covered.add(kindIndex);',
      '    const chooser = new TensorFlowChooser(TensorFlowChooser.create(4, CHOICES.length, 1),', '      (state) => [state.properties.px ?? 0, state.properties.py ?? 0, state.properties.opinion ?? 0, state.properties.like ?? 0], ' + num(mr[0].threshold, 0) + ');',
      ...(weighted ? ['    chooser.setWeights(WEIGHTS);'] : []),
      '    rows.push({ kind: KINDS[kindIndex].name, model: chooser, actions: CHOICES, none: WAIT });', '  }',
      '  twins = new Map();', '  for (const m of members) if (covered.has(m.kindIndex)) twins.set(m, new Twin(m.id + \'-twin\', { kind: m.kind }));',
      '  ready = new NSMnumTable(rows).assign([...twins.values()]);');
  }
  add('}', '');

  // ---- places, neighbours ----------------------------------------------------------------------------------------------
  add('// ---- Where an agent is: its column and row on a grid, its position on a plane, or where it is drawn when there is no space ----', 'function place(m) {');
  if (grid) add('  const cell = space.getAgentGridCoordinate(m);', '  return { x: cell.col, y: cell.row };');
  else if (plane) add('  return { x: m.position.x, y: m.position.y };');
  else add('  return m.layout;');
  add('}', '');
  if (grid) {
    add('// EDGES: what is across the border of the grid (' + edges + '): a cell, the word \'out\' (the agent falls out), or nothing (it turns back).',
      'function cellAt(row, col) {', '  if (row >= 0 && row < HEIGHT && col >= 0 && col < WIDTH) return { row, col };',
      '  if (EDGES === \'wrap round\') return { row: (row + HEIGHT) % HEIGHT, col: (col + WIDTH) % WIDTH };', '  return EDGES === \'fall out\' ? \'out\' : null;', '}', '');
  }
  if (needsNear) {
    add('// ---- NOTICING: who counts as a neighbour of agent m. (block: ' + noticing + ') ----', 'function neighbours(m) {');
    if (noticing === 'those it is connected to') {
      add('  return network.getConnections(m.id).map((c) => byId.get(c.target)).filter((o) => o.alive);');
    } else if (grid) {
      add('  const here = space.getAgentGridCoordinate(m);', '  const found = [];', '  for (const [dr, dc] of ' + (noticing === 'the four cells around' ? FOUR : EIGHT) + ') {',
        '    const cell = cellAt(here.row + dr, here.col + dc);', '    if (!cell || cell === \'out\') continue;', '    for (const other of space.getAgentsAtCell(cell)) if (other !== m && !found.includes(other)) found.push(other);', '  }', '  return found;');
    } else {
      add('  return space.findNeighbors(m.position, DISTANCE, { filterFn: (other) => other !== m }).items;');
    }
    add('}', '');
    add('function likeShare(m, near) {   // the share of neighbours of its own kind, or null with none', '  return near.length === 0 ? null : near.filter((o) => o.kindIndex === m.kindIndex).length / near.length;', '}', '');
  }

  // ---- rules ---------------------------------------------------------------------------------------------------------------
  const decides = tooFew || copy || halfway || pass;
  if (decides) {
    add('// ---- RULE: what an agent does with what it notices. decide() works out what agent m will change; step() makes the change. ----', 'function decide(m) {', '  const decision = {};', '  const near = neighbours(m);');
    for (const r of rule('too few like me, so I move')) add('  // RULE: too few like me, so I move. (block: too few like me, so I move)', '  // If the share of my neighbours that are my own kind is under the number below, I am unhappy, and I will move.',
      '  ' + scope(r) + '{', '    const share = likeShare(m, near);', '    decision.unhappy = share !== null && share < ' + num(r.threshold, 0.4) + ';   // ' + num(r.threshold, 0.4) + ': how many neighbours must be like me before I stay. Raise it and agents move more.', '  }');
    for (const r of rule('copy the majority')) add('  // RULE: copy the majority. (block: copy the majority)', '  // I take the group most of my neighbours belong to. If my own group is among the most common, I stay as I am.',
      '  ' + scope(r) + '{', '    const tally = new Map();', '    for (const o of near) tally.set(o.kindIndex, (tally.get(o.kindIndex) ?? 0) + 1);',
      '    const top = Math.max(0, ...tally.values());', '    const leaders = [...tally].filter(([, n]) => n === top).map(([k]) => k);',
      '    if (top > 0 && !leaders.includes(m.kindIndex)) decision.kindIndex = leaders[Math.floor(random() * leaders.length)];', '  }');
    for (const r of rule('meet halfway')) add('  // RULE: meet halfway. (block: meet halfway)', '  // I move my opinion part of the way towards the average opinion of the neighbours whose opinion is close to mine.', '  // ' + num(r.tolerance, 0.3) + ' is how close counts (raise it and more neighbours count); ' + num(r.pull, 0.5) + ' is how far I move (1 means all the way).',
      '  ' + scope(r) + '{', '    const close = near.filter((o) => Math.abs(o.opinion - m.opinion) <= ' + num(r.tolerance, 0.3) + ');', '    if (close.length > 0) {',
      '      const mean = close.reduce((sum, o) => sum + o.opinion, 0) / close.length;', '      decision.opinion = m.opinion + ' + num(r.pull, 0.5) + ' * (mean - m.opinion);', '    }', '  }');
    for (const r of rule('pass it on')) {
      const spreads = idx(r.spreads ?? kindNames[0]);
      add('  // RULE: pass it on. (block: pass it on)', '  // Each neighbour in group ' + q(kindNames[spreads]) + ' passes it on to me with a chance of ' + num(r.chance, 0.5) + ' (0 never, 1 always). Raise it and it spreads faster.',
        '  ' + scope(r) + '{', '    const carriers = near.filter((o) => o.kindIndex === ' + spreads + ').length;',
        '    if (m.kindIndex !== ' + spreads + ' && carriers > 0 && random() < 1 - Math.pow(1 - ' + num(r.chance, 0.5) + ', carriers)) decision.kindIndex = ' + spreads + ';', '  }');
    }
    add('  return decision;', '}', '');
  }
  add('// Makes the changes decide() worked out, and counts how many agents changed.', 'function settle(m, decision) {');
  if (copy || pass) add('  if (decision.kindIndex !== undefined && decision.kindIndex !== m.kindIndex) {', '    m.kindIndex = decision.kindIndex;', '    changed++;', '  }');
  if (halfway) add('  if (decision.opinion !== undefined && Math.abs(decision.opinion - m.opinion) > 1e-9) {', '    m.opinion = decision.opinion;', '    changed++;', '  }');
  if (tooFew) add('  if (decision.unhappy !== undefined) m.unhappy = decision.unhappy;');
  if (!decides) add('  // no rule changes an agent\'s kind, opinion or happiness');
  add('}', '');

  // ---- moving ------------------------------------------------------------------------------------------------------------------
  add('// ---- MOVING: how an agent changes place. (blocks: ' + [...new Set(kindNames.map((k) => moverOf(k)).filter(Boolean))].join(', ') + ') ----', '// Each kind moves in its own way; move() near the end of this part picks the way for the agent it is given.', 'function remove(m) {   // takes an agent out of the model (it fell out over the border)', '  m.alive = false;');
  if (grid || plane) add('  space.removeAgent(m);');
  add('}', '');
  if (grid) {
    add('function stepFrom(m, dr, dc) {   // the cell one step away (dr rows, dc columns), the word \'out\', or nothing', '  const here = space.getAgentGridCoordinate(m);', '  return cellAt(here.row + dr, here.col + dc);', '}',
      'function goTo(m, cell) {', "  if (cell === 'out') remove(m);", '  else if (cell && space.canPlaceAgent(cell)) space.placeAgentAtCell(m, cell);', '}', '');
    if (wanders) add('// MOVING: wanders. It steps to a random cell next to it, if that cell is empty.', 'function wander(m) {', '  const [dr, dc] = ' + EIGHT + '[Math.floor(random() * 8)];', '  goTo(m, stepFrom(m, dr, dc));', '}', '');
    if (emptyCell) add('// MOVING: moves to an empty cell when unhappy. An unhappy agent jumps to any empty cell; a happy one stays.', 'function moveToEmptyCell(m) {', '  if (!m.unhappy) return;', '  const empty = space.getEmptyCells();', '  if (empty.length > 0) space.placeAgentAtCell(m, empty[Math.floor(random() * empty.length)]);', '}', '');
    if (toward) add('// MOVING: goes towards a place. x and y say where, as a share of the width and height (0.5 and 0.5 is the middle); reach is how near it must be to head there, otherwise it wanders.', 'function goTowards(m, x, y, reach) {',
      '  const here = space.getAgentGridCoordinate(m);', '  const target = { row: Math.round(y * (HEIGHT - 1)), col: Math.round(x * (WIDTH - 1)) };',
      '  const gap = (r, c) => Math.hypot(r - target.row, c - target.col);', '  if (reach !== undefined && gap(here.row, here.col) > reach) return wander(m);',
      '  let best = null;', '  let bestGap = gap(here.row, here.col);', '  for (const [dr, dc] of ' + EIGHT + ') {', '    const cell = cellAt(here.row + dr, here.col + dc);',
      "    if (cell === 'out') { if (gap(here.row + dr, here.col + dc) < bestGap) { remove(m); return; } continue; }",
      '    if (cell && space.canPlaceAgent(cell) && gap(cell.row, cell.col) < bestGap) { best = cell; bestGap = gap(cell.row, cell.col); }', '  }',
      '  if (best) space.placeAgentAtCell(m, best);', '}', '');
    if (keepsAway) add('// MOVING: keeps away from others. It moves to the empty cell next to it that has the fewest others around.', 'function keepAway(m) {',
      '  const here = space.getAgentGridCoordinate(m);', '  const crowd = (row, col) => {', '    let n = 0;', '    for (const [dr, dc] of ' + EIGHT + ') {', '      const c = cellAt(row + dr, col + dc);',
      "      if (c && c !== 'out') n += space.getAgentsAtCell(c).filter((o) => o !== m).length;", '    }', '    return n;', '  };',
      '  let best = crowd(here.row, here.col);', '  let options = [];', '  for (const [dr, dc] of ' + EIGHT + ') {', '    const cell = cellAt(here.row + dr, here.col + dc);',
      "    if (!cell || cell === 'out' || !space.canPlaceAgent(cell)) continue;", '    const n = crowd(cell.row, cell.col);', '    if (n < best) { best = n; options = [cell]; } else if (n === best && options.length > 0) options.push(cell);', '  }',
      '  if (options.length > 0) space.placeAgentAtCell(m, options[Math.floor(random() * options.length)]);', '}', '');
  } else if (plane) {
    add('// EDGES: after a move, the border is applied. ' + (fallsOut ? 'an agent over the border falls out' : EDGES_WORDS(edges)),
      'function keepOnPlane(m) {',
      ...(fallsOut ? ['  const { x, y } = m.position;', '  if (x < 0 || x > WIDTH || y < 0 || y > HEIGHT) remove(m);', '  else space.moveAgent(m, m.position);'] : ['  space.moveAgent(m, m.position);   // the space applies the border']), '}', '');
    if (wanders) add('// MOVING: wanders. A small push in a random direction each step; strength is how big the push is.', 'function wander(m, strength) {', '  m.wander(strength);', '  m.step();', '  keepOnPlane(m);', '}', '');
    if (toward) add('// MOVING: goes towards a place. x and y say where, as a share of the width and height (0.5 and 0.5 is the middle); reach is how near it must be to head there, otherwise it wanders; strength is how hard it pushes.', 'function goTowards(m, x, y, reach, strength) {', '  const target = { x: x * WIDTH, y: y * HEIGHT };',
      '  if (reach !== undefined && space.distance(m.position, target) > reach) m.wander(0.3);', '  else m.moveToward(target, strength);', '  m.step();', '  keepOnPlane(m);', '}', '');
    if (keepsAway) add('// MOVING: keeps away from others. It pushes away from every neighbour; strength is how hard.', 'function keepAway(m, strength) {', '  for (const other of neighbours(m)) m.moveAway(other.position, strength);', '  m.step();', '  keepOnPlane(m);', '}', '');
  }
  if (small) {
    add('// RULE: a small model chooses, continued. What the small model may do: one step up, down, left or right, or nothing.', '// Its answers are only places in this list (0, 1, 2 or 3), or none; code makes the move.',
      'const CHOICES = [', "  { type: 'MOVE', parameters: { dx: 0, dy: -1 } },", "  { type: 'MOVE', parameters: { dx: 0, dy: 1 } },", "  { type: 'MOVE', parameters: { dx: -1, dy: 0 } },", "  { type: 'MOVE', parameters: { dx: 1, dy: 0 } },", '];',
      "const WAIT = { type: 'CHANGE_PROPERTY', parameters: { property: 'waiting', absolute: 1 } };", 'class Twin extends MLAgent {}   // what the model reads from: numbers about the agent, nothing of the space', '');
    add('async function choose(m) {', '  const twin = twins.get(m);', '  if (!twin) return null;', '  const here = place(m);',
      '  twin.setProperty(\'kind\', m.kind);', '  twin.setProperty(\'px\', here.x / ' + (grid ? 'Math.max(1, WIDTH - 1)' : 'WIDTH') + ');', '  twin.setProperty(\'py\', here.y / ' + (grid ? 'Math.max(1, HEIGHT - 1)' : 'HEIGHT') + ');',
      '  twin.setProperty(\'opinion\', m.opinion);', '  twin.setProperty(\'like\', ' + (needsNear ? 'likeShare(m, neighbours(m)) ?? 0' : '0') + ');', '  let action = null;', '  const take = (event) => { action = event.action; };',
      "  twin.once('mlPrediction', take);", "  twin.once('fallbackUsed', take);", '  await twin.step();', "  twin.off('mlPrediction', take);", "  twin.off('fallbackUsed', take);", '  return action;', '}', '');
    const stride = num(rule('a small model chooses')[0].stride, 5);
    add('function followChoice(m) {   // code makes the move the model chose', '  const action = m.choice;', '  m.choice = null;', "  if (!action || action.type !== 'MOVE') return;");
    if (grid) add('  goTo(m, stepFrom(m, action.parameters.dy, action.parameters.dx));');
    else add('  m.setPosition({ x: m.position.x + action.parameters.dx * ' + stride + ', y: m.position.y + action.parameters.dy * ' + stride + ' });', '  keepOnPlane(m);');
    add('}', '');
  }
  add('// move(m) picks the way agent m moves, by the group it is in.', 'function move(m) {');
  if (small) add('  if (m.choice) return followChoice(m);');
  const cases = kinds.map((k, i) => {
    const how = moves[k.name];
    if (!how || how.element === 'stays put') return null;
    const s = num(how.strength, 0.5);
    const call = {
      'wanders': grid ? 'wander(m)' : 'wander(m, ' + s + ')',
      'moves to an empty cell when unhappy': 'moveToEmptyCell(m)',
      'goes towards a place': 'goTowards(m, ' + num(how.x, 0.5) + ', ' + num(how.y, 0.5) + ', ' + (how.reach === undefined ? 'undefined' : num(how.reach, 0)) + (grid ? '' : ', ' + s) + ')',
      'keeps away from others': grid ? 'keepAway(m)' : 'keepAway(m, ' + s + ')',
    }[how.element];
    return '    case ' + i + ': ' + call + '; break;   // group ' + q(k.name) + ': ' + how.element;
  }).filter(Boolean);
  if (cases.length) add('  switch (m.kindIndex) {', ...cases, '  }'); else add('  // no kind moves');
  add('}', '');

  // ---- rest when tired ---------------------------------------------------------------------------------------------------------
  if (rest) {
    const r = rule('rest when tired')[0];
    add('// ---- RULE: rest when tired. (block: rest when tired) ----', '// A behaviour tree is a list of choices tried in order: first "am I tired? then rest", otherwise "move".', '// TIRED: an agent whose energy is under this number rests. RESTED: it keeps resting until its energy reaches this number.', '// RECOVERY: energy gained each step of resting. SPEND: energy used up by each move. Raise SPEND and agents tire sooner.',
      'const TIRED = ' + num(r.tired, 20) + ', RESTED = ' + num(r.rested, 80) + ', RECOVERY = ' + num(r.recovery, 1.5) + ', SPEND = ' + num(r.spend, 0.3) + ';',
      'function makeTree(m) {', '  const resting = new SequenceNode(\'rest\')', '    .addChild(new ConditionNode(\'tired?\', () => ' + (r.kinds ? '(' + r.kinds.map((k) => 'm.kindIndex === ' + idx(k)).join(' || ') + ') && ' : '') + '(m.resting || m.energy < TIRED)))',
      '    .addChild(new ActionNode(\'rest\', () => {', '      m.resting = true;', '      m.energy = Math.min(100, m.energy + RECOVERY);', '      if (m.energy >= RESTED) { m.resting = false; return NodeStatus.SUCCESS; }', '      return NodeStatus.RUNNING;', '    }));',
      '  const moves = new ActionNode(\'move\', () => {', '    m.resting = false;', '    move(m);', ...(r.kinds ? ['    if (' + r.kinds.map((k) => 'm.kindIndex === ' + idx(k)).join(' || ') + ') m.energy = Math.max(0, m.energy - SPEND);'] : ['    m.energy = Math.max(0, m.energy - SPEND);']), '    return NodeStatus.SUCCESS;', '  });',
      '  return new BehaviorTree(new SelectorNode(\'root\').addChild(resting).addChild(moves));', '}', '');
  }
  add('// act(m): agent m takes its action for this step' + (rest ? ' (rest or move, by its tree)' : '') + ', and we count it if it changed place.', 'function act(m) {', '  const before = place(m);');
  if (rest) add('  if (' + (rule('rest when tired')[0].kinds ? rule('rest when tired')[0].kinds.map((k) => 'm.kindIndex === ' + idx(k)).join(' || ') : 'true') + ') m.tree.execute(m);', '  else move(m);');
  else add('  move(m);');
  add('  if (!m.alive) { changed++; return; }', '  const after = place(m);', '  if (before.x !== after.x || before.y !== after.y) changed++;', '}', '');

  // ---- turns / step -------------------------------------------------------------------------------------------------------------------
  add('// ---- TURNS: ' + turns + '. (block: ' + turns + ') ----', '// step() is one step of the model: every agent takes its turn, then (in the page) the picture is drawn. A run is this repeated.',
    (turns === 'all at once' ? '// All at once: every agent first decides from the picture of the step before, and only then does anybody act.' : '// One by one: each agent decides and acts before the next one looks.'),
    (small ? 'async ' : '') + 'function step() {', '  if (finished) return;');
  if (small) add('  await ready;');
  add('  changed = 0;', '  const order = scheduler.schedule(members.filter((m) => m.alive));');
  const dec = decides ? 'decide(m)' : '{}';
  if (turns === 'all at once') {
    add('  const decisions = order.map((m) => ' + dec + ');   // every agent decides from the same picture of the step before');
    if (small) add('  const choices = [];', '  for (const m of order) choices.push(await choose(m));');
    add('  order.forEach((m, i) => { settle(m, decisions[i]);' + (small ? ' m.choice = choices[i];' : '') + ' });', '  for (const m of order) if (m.alive) act(m);');
  } else {
    add('  for (const m of order) {', '    if (!m.alive) continue;', '    settle(m, ' + dec + ');');
    if (small) add('    m.choice = await choose(m);');
    add('    act(m);', '  }');
  }
  add('  stepNumber++;');
  if (ending) add('  // ENDING: ' + ending.element + '. (block: ' + ending.element + ')');
  if (ending?.element === 'stops after a number of steps') add('  if (stepNumber >= LAST_STEP) finished = true;   // ending: stops after a number of steps');
  if (ending?.element === 'stops when nothing changes') add('  if (changed === 0) finished = true;   // ending: stops when nothing changes');
  add('}', '');

  // ---- reading ---------------------------------------------------------------------------------------------------------------------------
  add('// ---- WATCHING: the numbers a chart reads. (blocks: ' + (config.watching ?? []).map((w) => w.element).join(', ') + ') ----', '// counts: how many agents of each group; mixed: the share of neighbours who are my kind, averaged over everyone;', '// spread: the highest opinion minus the lowest; unhappy: how many are below the happy number of the rule; changed: how many changed last step.', 'function metrics() {', '  const alive = members.filter((m) => m.alive);', '  const counts = {};', '  for (const kind of KINDS) counts[kind.name] = 0;', '  for (const m of alive) counts[m.kind]++;');
  if (needsNear) {
    const tf = rule('too few like me, so I move');
    add('  let shares = 0, sharing = 0, unhappy = 0;', '  for (const m of alive) {', '    const share = likeShare(m, neighbours(m));', '    if (share !== null) { shares += share; sharing++; }');
    if (tf.length) add('    ' + tf.map((r) => (r.kinds ? 'if ((' + r.kinds.map((k) => 'm.kindIndex === ' + idx(k)).join(' || ') + ') && ' : 'if (') + 'share !== null && share < ' + num(r.threshold, 0.4) + ') unhappy++;').slice(0, 1));
    add('  }');
  } else add('  const shares = 0, sharing = 0, unhappy = 0;');
  add('  const opinions = alive.map((m) => m.opinion);', '  return {', '    step: stepNumber,', '    population: alive.length,', '    counts,', '    mixed: sharing ? shares / sharing : 0,   // watching: how mixed the neighbourhoods are',
    '    spread: opinions.length ? Math.max(...opinions) - Math.min(...opinions) : 0,   // watching: how far opinions are spread', '    unhappy,', '    changed,', '    ended: finished,', '  };', '}', '');
  add('// WATCHING: the picture. state() lists every agent with its group, place, opinion and energy, and the links, for drawing.', 'function state() {', '  const alive = members.filter((m) => m.alive);', '  const index = new Map(alive.map((m, i) => [m.id, i]));', '  const links = [];');
  if (conn) add('  for (const c of network.getAllConnections()) {', '    const from = index.get(c.source), to = index.get(c.target);', '    if (from !== undefined && to !== undefined && from < to) links.push([from, to]);', '  }');
  add('  return {', '    step: stepNumber,', '    space: { kind: ' + q(space) + ', width: ' + (net ? 1 : 'WIDTH') + ', height: ' + (net ? 1 : 'HEIGHT') + ' },', '    kinds: KINDS.map((k) => k.name),', '    links,',
    '    agents: alive.map((m) => ({ id: m.id, kind: m.kind, kindIndex: m.kindIndex, ...place(m), opinion: m.opinion, energy: m.energy, resting: m.resting, unhappy: m.unhappy })),', '  };', '}', '');
  if (how === 'module') {
    add('// RUN IT: build() makes the model. After that, call step() again and again (each call is one step), and read state() and metrics() to draw or chart it.', '// reset() builds it afresh. The names below are what other code can use.', 'build();', 'export { build as reset, step, state, metrics' + (needsNear ? ', neighbours' : '') + ' };');
  } else {
    add('// RUN IT: build() makes the model. The page then calls model.step() again and again (each call is one step) and reads model.state() and model.metrics() to draw the picture and the charts.', 'build();', 'const model = { reset: build, step, state, metrics' + (needsNear ? ', neighbours' : '') + ' };');
  }
  return out.join('\n') + '\n';
}

function EDGES_WORDS(edges) {
  return edges === 'wrap round' ? 'the space wraps an agent round' : 'the space turns an agent back';
}
