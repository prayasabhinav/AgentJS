#!/usr/bin/env node
/**
 * Tests runModel (src/model/runModel.ts) against the built package, and the sixteen elements of the agent-based model
 * syntax that AgentJS 1.2.0 added: moving to an empty cell when unhappy, keeping away from others, the three ways of
 * connecting, four rules, turns all at once, three things to watch, two ways to end and the seed. The expectations were
 * written before the code. A config is a plain object whose keys are the syntax's element types and whose "element" is the
 * name of one of that type's elements.
 */
import { runModel, seedRandom, random, TensorFlowChooser } from './dist/index.es.js';

let passed = 0, total = 0;
const check = (name, ok) => { total++; if (ok) passed++; console.log(`${ok ? '✅' : '❌'} ${name}`); };
const throwsWith = (fn, words) => { try { fn(); return false; } catch (e) { return words.every((w) => String(e.message).includes(w)); } };
const close = (a, b, tol = 1e-9) => Math.abs(a - b) <= tol;

const two = (a = 30, b = 30, extra = {}) => ({ element: 'two kinds', kinds: [{ name: 'red', count: a, ...extra }, { name: 'blue', count: b, ...extra }] });
const one = (count, extra = {}) => ({ element: 'one kind', kinds: [{ name: 'dot', count, ...extra }] });
const run = (config, steps) => { const m = runModel(config); for (let i = 0; i < steps; i++) m.step(); return m; };
const cellOf = (a) => `${a.x},${a.y}`;

// ---- the seed -----------------------------------------------------------------------------------------------------
seedRandom(5); const first = [random(), random(), random()];
seedRandom(5); const again = [random(), random(), random()];
seedRandom(6); const other = [random(), random(), random()];
seedRandom(null);
check('a seeded generator gives the same numbers from the same seed', first.every((v, i) => v === again[i]) && first.every((v) => v >= 0 && v < 1));
check('another seed gives other numbers', first.some((v, i) => v !== other[i]));

const walk = (chance) => ({ space: { element: 'an open plane', width: 200, height: 200 }, edges: { element: 'wrap round' }, 'kinds of agent': one(25),
  noticing: { element: 'anyone within a distance', distance: 30 }, moving: { dot: { element: 'wanders', strength: 0.5 } }, rule: [], turns: { element: 'one by one, in a new random order each step' }, chance });
const positions = (m) => JSON.stringify(m.state().agents.map((a) => [a.x, a.y]));
check('the same each run: two runs from one seed come out the same', positions(run(walk({ element: 'the same each run', seed: 7 }), 20)) === positions(run(walk({ element: 'the same each run', seed: 7 }), 20)));
check('the same each run: reset starts the same run again', (() => { const m = run(walk({ element: 'the same each run', seed: 7 }), 20); const a = positions(m); m.reset(); for (let i = 0; i < 20; i++) m.step(); return a === positions(m); })());
check('the same each run: another seed gives another run', positions(run(walk({ element: 'the same each run', seed: 7 }), 20)) !== positions(run(walk({ element: 'the same each run', seed: 8 }), 20)));
check('different each run: two runs differ', positions(run(walk({ element: 'different each run' }), 20)) !== positions(run(walk({ element: 'different each run' }), 20)));

// ---- a grid: too few like me, so I move; moving to an empty cell; neighbours and edges ------------------------------
const schelling = (threshold, extra = {}) => ({
  space: { element: 'a grid of cells', width: 12, height: 12 }, edges: { element: 'wrap round' }, 'kinds of agent': two(50, 50),
  noticing: { element: 'the eight cells around' },
  moving: { red: { element: 'moves to an empty cell when unhappy' }, blue: { element: 'moves to an empty cell when unhappy' } },
  rule: [{ element: 'too few like me, so I move', threshold }], turns: { element: 'one by one, in a new random order each step' },
  watching: [{ element: 'the picture' }, { element: 'how mixed the neighbourhoods are' }], chance: { element: 'the same each run', seed: 3 }, ...extra });
const sorted = run(schelling(0.6), 40);
const start = runModel(schelling(0.6));
check('too few like me: with a high threshold agents sort into clusters', sorted.metrics().mixed > start.metrics().mixed + 0.15);
check('too few like me: some start unhappy, and metrics counts them', start.metrics().unhappy > 0 && start.metrics().unhappy <= 100);
const calm = run(schelling(0), 10);
check('too few like me: with a threshold of nothing nobody is unhappy and nobody moves', calm.metrics().unhappy === 0 && positions(calm) === positions(runModel(schelling(0))));
check('moves to an empty cell: nobody shares a cell and nobody is lost', (() => { const cells = sorted.state().agents.map(cellOf); return new Set(cells).size === 100 && cells.length === 100; })());
check('moves to an empty cell: it stays inside the grid', sorted.state().agents.every((a) => a.x >= 0 && a.x < 12 && a.y >= 0 && a.y < 12 && Number.isInteger(a.x) && Number.isInteger(a.y)));

const full = (edge) => runModel({ space: { element: 'a grid of cells', width: 5, height: 5 }, edges: { element: edge }, 'kinds of agent': one(25), noticing: { element: 'the eight cells around' }, rule: [] });
const counts = (m) => m.state().agents.map((a) => m.neighbours(a.id).length);
check('wrap round on a grid: every cell has eight neighbours', counts(full('wrap round')).every((n) => n === 8));
check('bounce back on a grid: corners have three, sides five, the middle eight', (() => { const c = counts(full('bounce back')).sort((a, b) => a - b); return c.filter((n) => n === 3).length === 4 && c.filter((n) => n === 5).length === 12 && c.filter((n) => n === 8).length === 9; })());
check('the four cells around: edges that wrap give four, a corner without wrapping gives two', counts(runModel({ space: { element: 'a grid of cells', width: 5, height: 5 }, edges: { element: 'wrap round' }, 'kinds of agent': one(25), noticing: { element: 'the four cells around' }, rule: [] })).every((n) => n === 4)
  && Math.min(...counts(runModel({ space: { element: 'a grid of cells', width: 5, height: 5 }, edges: { element: 'bounce back' }, 'kinds of agent': one(25), noticing: { element: 'the four cells around' }, rule: [] }))) === 2);
check('a full grid refuses more agents than cells, by name', throwsWith(() => runModel({ space: { element: 'a grid of cells', width: 3, height: 3 }, 'kinds of agent': one(10), noticing: { element: 'the eight cells around' }, rule: [] }), ['10', 'cells']));

// ---- a plane: keeps away from others, towards a place, edges --------------------------------------------------------
const crowd = (moving) => ({ space: { element: 'an open plane', width: 100, height: 100 }, edges: { element: 'bounce back' }, 'kinds of agent': one(60),
  noticing: { element: 'anyone within a distance', distance: 12 }, moving: { dot: moving }, rule: [], turns: { element: 'one by one, in a new random order each step' },
  chance: { element: 'the same each run', seed: 11 } });
const meanNear = (m) => m.state().agents.reduce((s, a) => s + m.neighbours(a.id).length, 0) / m.state().agents.length;
const keep = run(crowd({ element: 'keeps away from others', strength: 1 }), 60);
check('keeps away from others: agents end up with fewer others near them', meanNear(keep) < meanNear(runModel(crowd({ element: 'keeps away from others', strength: 1 }))) * 0.6);
check('keeps away from others: on a grid it moves to the empty cell with fewest neighbours', (() => {
  const c = { space: { element: 'a grid of cells', width: 10, height: 10 }, edges: { element: 'bounce back' }, 'kinds of agent': one(40), noticing: { element: 'the eight cells around' }, moving: { dot: { element: 'keeps away from others' } }, rule: [], chance: { element: 'the same each run', seed: 2 } };
  const before = meanNear(runModel(c)), after = meanNear(run(c, 30)); return after < before; })());
check('stays put: nobody moves', positions(run({ ...crowd({ element: 'stays put' }) }, 10)) === positions(runModel(crowd({ element: 'stays put' }))));
check('wanders: agents move', positions(run(crowd({ element: 'wanders' }), 10)) !== positions(runModel(crowd({ element: 'wanders' }))));
const dist = (m) => m.state().agents.reduce((s, a) => s + Math.hypot(a.x - 50, a.y - 50), 0) / m.state().agents.length;
check('goes towards a place: agents end nearer to the place', dist(run(crowd({ element: 'goes towards a place', x: 0.5, y: 0.5, strength: 1 }), 60)) < dist(runModel(crowd({ element: 'goes towards a place', x: 0.5, y: 0.5, strength: 1 }))) * 0.5);
const pushed = (edge) => run({ ...crowd({ element: 'goes towards a place', x: 5, y: 0.5, strength: 3 }), edges: { element: edge }, 'kinds of agent': one(40) }, 80);
check('wrap round on a plane: nobody leaves and everybody stays inside', (() => { const m = pushed('wrap round'); return m.metrics().population === 40 && m.state().agents.every((a) => a.x >= 0 && a.x <= 100 && a.y >= 0 && a.y <= 100); })());
check('bounce back on a plane: nobody leaves and everybody stays inside', (() => { const m = pushed('bounce back'); return m.metrics().population === 40 && m.state().agents.every((a) => a.x >= 0 && a.x <= 100 && a.y >= 0 && a.y <= 100); })());
check('fall out on a plane: agents that reach the border leave the model', (() => { const m = pushed('fall out'); return m.metrics().population < 40 && m.metrics().counts.dot === m.metrics().population; })());

// ---- connections only: ring, at random, to the nearest ---------------------------------------------------------------
const linked = (connections, kinds, extra = {}) => ({ space: { element: 'connections only' }, 'kinds of agent': kinds, noticing: { element: 'those it is connected to' }, connections, rule: [], turns: { element: 'one by one, in the same order each step' }, ...extra });
const degree = (m) => { const d = new Map(); for (const [a, b] of m.state().links) { d.set(a, (d.get(a) ?? 0) + 1); d.set(b, (d.get(b) ?? 0) + 1); } return m.state().agents.map((_, i) => d.get(i) ?? 0); };
const ring = runModel(linked({ element: 'a ring', reach: 2 }, one(12)));
check('a ring: each agent is linked to the two before it and the two after it', ring.state().links.length === 24 && degree(ring).every((d) => d === 4)
  && ring.neighbours(ring.state().agents[0].id).sort().join() === ['dot-1', 'dot-2', 'dot-10', 'dot-11'].sort().join());
check('a ring: shortcuts rewire some links but keep none doubled', (() => { const m = runModel(linked({ element: 'a ring', reach: 2, shortcuts: 0.5 }, one(40), { chance: { element: 'the same each run', seed: 4 } })); const keys = m.state().links.map(([a, b]) => `${Math.min(a, b)}-${Math.max(a, b)}`); return new Set(keys).size === keys.length && keys.some((k) => { const [a, b] = k.split('-').map(Number); const gap = Math.min(b - a, 40 - (b - a)); return gap > 2; }); })());
check('at random: a chance of nothing links nobody', runModel(linked({ element: 'at random', chance: 0 }, one(30))).state().links.length === 0);
check('at random: a chance of one links every pair', runModel(linked({ element: 'at random', chance: 1 }, one(30))).state().links.length === 30 * 29 / 2);
check('at random: a middle chance links about that share of pairs', (() => { const n = runModel(linked({ element: 'at random', chance: 0.2 }, one(60), { chance: { element: 'the same each run', seed: 9 } })).state().links.length; return n > 0.12 * 1770 && n < 0.28 * 1770; })());
check('to the nearest: each agent is linked to the three nearest it', (() => {
  const m = runModel(linked({ element: 'to the nearest', count: 3 }, one(25), { chance: { element: 'the same each run', seed: 5 } })); const a = m.state().agents;
  return a.every((me) => { const near = a.filter((o) => o !== me).sort((p, q) => Math.hypot(p.x - me.x, p.y - me.y) - Math.hypot(q.x - me.x, q.y - me.y)).slice(0, 3).map((o) => o.id); const mine = new Set(m.neighbours(me.id)); return near.every((id) => mine.has(id)); }); })());
check('connections only: an agent that moves is refused, by name', throwsWith(() => runModel(linked({ element: 'a ring', reach: 1 }, one(5), { moving: { dot: { element: 'wanders' } } })), ['wanders', 'connections only']));
check('noticing those it is connected to with no connections is refused, by name', throwsWith(() => runModel({ space: { element: 'an open plane', width: 10, height: 10 }, 'kinds of agent': one(5), noticing: { element: 'those it is connected to' }, rule: [{ element: 'copy the majority' }] }), ['connections']));

// ---- rules on connections ----------------------------------------------------------------------------------------------
const everyone = (kinds, rules, turns, extra = {}) => linked({ element: 'a ring', reach: 10 }, kinds, { rule: rules, turns: { element: turns }, ...extra });
check('copy the majority: a lone agent takes the kind all the others have', (() => { const m = run(everyone({ element: 'two kinds', kinds: [{ name: 'few', count: 1 }, { name: 'many', count: 10 }] }, [{ element: 'copy the majority' }], 'all at once'), 1); return m.metrics().counts.few === 0 && m.metrics().counts.many === 11; })());
check('copy the majority: agents swap with nobody lost or made up', (() => { const m = run(everyone({ element: 'two kinds', kinds: [{ name: 'a', count: 5 }, { name: 'b', count: 5 }] }, [{ element: 'copy the majority' }], 'all at once'), 1); return m.metrics().counts.a + m.metrics().counts.b === 10; })());
const opinions = (tolerance, lo2) => everyone({ element: 'two kinds', kinds: [{ name: 'low', count: 10, opinion: [0, 0] }, { name: 'high', count: 10, opinion: [lo2, lo2] }] }, [{ element: 'meet halfway', tolerance, pull: 0.5 }], 'one by one, in a new random order each step');
check('meet halfway: opinions within the tolerance come together', (() => { const m = run(opinions(0.5, 0.4), 30); return m.metrics().spread < 0.01; })());
check('meet halfway: opinions further apart than the tolerance do not move', (() => { const m = run(opinions(0.1, 0.9), 30); return close(m.metrics().spread, 0.9); })());
const spread = (e) => runModel(everyone(two(10, 10, e), [], 'all at once'));
check('how far opinions are spread: the highest minus the lowest', close(runModel(everyone({ element: 'two kinds', kinds: [{ name: 'a', count: 5, opinion: [0.2, 0.2] }, { name: 'b', count: 5, opinion: [0.8, 0.8] }] }, [], 'all at once')).metrics().spread, 0.6) && close(spread({ opinion: [0.5, 0.5] }).metrics().spread, 0));
const heard = (chance, turns, n = 20) => run(linked({ element: 'a ring', reach: 1 }, { element: 'two kinds', kinds: [{ name: 'heard', count: 1 }, { name: 'unheard', count: n - 1 }] },
  { rule: [{ element: 'pass it on', spreads: 'heard', chance }], turns: { element: turns } }), 1).metrics().counts.heard;
check('pass it on: a chance of nothing spreads nothing', heard(0, 'all at once') === 1);
check('pass it on, all at once: with a chance of one it spreads one link a step', heard(1, 'all at once') === 3);
check('turns, one by one in the same order: the news runs round the ring in one step', heard(1, 'one by one, in the same order each step') === 20);
check('turns, one by one in a new random order: the news reaches at least as far as all at once', heard(1, 'one by one, in a new random order each step') >= 3);
check('pass it on: the spread kind is named, and an unknown name is refused', throwsWith(() => heard(1, 'all at once') && runModel(linked({ element: 'a ring', reach: 1 }, one(5), { rule: [{ element: 'pass it on', spreads: 'ghost', chance: 1 }] })), ['ghost']));

// ---- watching ----------------------------------------------------------------------------------------------------------
check('a count of each kind over time: metrics counts every kind', (() => { const m = runModel(everyone({ element: 'two kinds', kinds: [{ name: 'a', count: 7 }, { name: 'b', count: 4 }] }, [], 'all at once')); const c = m.metrics().counts; return c.a === 7 && c.b === 4 && m.metrics().population === 11; })());
check('how mixed the neighbourhoods are: 1 for one kind, the share of like neighbours for two', close(runModel(everyone(one(10), [], 'all at once')).metrics().mixed, 1)
  && close(runModel(everyone(two(10, 10), [], 'all at once')).metrics().mixed, 9 / 19, 1e-9));

// ---- ending ---------------------------------------------------------------------------------------------------------------
const ending = (e) => ({ ...crowd({ element: 'wanders' }), ending: e });
check('stops after a number of steps: it stops there and no later', (() => { const m = run(ending({ element: 'stops after a number of steps', steps: 5 }), 12); return m.metrics().step === 5 && m.metrics().ended === true && m.ended === true; })());
check('stops after a number of steps: before that it has not ended', (() => { const m = run(ending({ element: 'stops after a number of steps', steps: 5 }), 4); return m.metrics().ended === false; })());
check('stops when nothing changes: agents that stay put end it at the first step', (() => { const m = run({ ...crowd({ element: 'stays put' }), ending: { element: 'stops when nothing changes' } }, 6); return m.metrics().ended === true && m.metrics().step === 1; })());
check('stops when nothing changes: wandering agents never end it', run({ ...crowd({ element: 'wanders' }), ending: { element: 'stops when nothing changes' } }, 20).metrics().ended === false);
check('stops when nothing changes: a sorted grid ends by itself', (() => { const m = run(schelling(0.4, { ending: { element: 'stops when nothing changes' } }), 400); return m.metrics().ended === true && m.metrics().step < 400; })());
check('runs until stopped: it never ends by itself', run({ ...crowd({ element: 'wanders' }), ending: { element: 'runs until stopped' } }, 30).metrics().ended === false);

// ---- rest when tired (a behaviour tree) ---------------------------------------------------------------------------------------
const tired = (energy) => ({ ...crowd({ element: 'wanders', strength: 1 }), 'kinds of agent': one(10, { energy: [energy, energy] }), rule: [{ element: 'rest when tired', tired: 20, rested: 40, spend: 1, recovery: 5 }] });
check('rest when tired: a tired agent rests, gaining energy, and does not move', (() => { const m = runModel(tired(10)); const before = positions(m); m.step(); m.step(); return positions(m) === before && m.state().agents.every((a) => a.resting && close(a.energy, 20)); })());
check('rest when tired: it carries on resting until rested, then moves and spends', (() => { const m = run(tired(10), 6); const a = m.state().agents[0]; return !a.resting && a.energy >= 35 && a.energy < 41; })());
check('rest when tired: a rested agent moves from the first step and spends energy', (() => { const m = runModel(tired(90)); const before = positions(m); m.step(); return positions(m) !== before && m.state().agents.every((a) => close(a.energy, 89)); })());

// ---- a small model chooses ----------------------------------------------------------------------------------------------------
const chooser = { space: { element: 'a grid of cells', width: 15, height: 15 }, edges: { element: 'wrap round' }, 'kinds of agent': one(20), noticing: { element: 'the eight cells around' },
  rule: [{ element: 'a small model chooses', threshold: 0 }], turns: { element: 'one by one, in a new random order each step' } };
const model = runModel(chooser);
const stepped = model.step();
check('a small model chooses: a step returns a promise to wait for, and a plain model returns none', stepped instanceof Promise && runModel(walk({ element: 'different each run' })).step() === undefined);
await stepped;
check('a small model chooses: it acts only from its list, a cell at a time, and loses nobody', await (async () => {
  let last = model.state().agents.map((a) => [a.x, a.y]); let ok = true;
  for (let i = 0; i < 6; i++) { await model.step(); const now = model.state().agents.map((a) => [a.x, a.y]); ok = ok && now.every(([x, y], k) => Math.abs(x - last[k][0]) <= 1 && Math.abs(y - last[k][1]) <= 1 || Math.abs(x - last[k][0]) === 14 || Math.abs(y - last[k][1]) === 14); last = now; }
  return ok && model.metrics().population === 20 && new Set(last.map((p) => p.join())).size === 20; })());
model.dispose();
check('a small model chooses: a model that is disposed can be disposed again', (() => { model.dispose(); return true; })());

// a small model with weights a person's keys made: the weights are used, the run repeats from its seed, and situations say what the model reads
const sitConfig = { ...chooser, chance: { element: 'the same each run', seed: 4 } };
const sits = (() => { const m = runModel(sitConfig); const x = m.situations(); m.dispose(); return x; })();
check('situations: one for each agent a small model covers, with its four numbers and plain facts', sits.length === 20 && sits.every((x) => x.features.length === 4 && x.features.every((v) => v >= 0 && v <= 1) && Number.isInteger(x.neighbours) && x.likeNeighbours <= x.neighbours));
check('situations: none when no small model is in the rules', (() => { const m = runModel(walk({ element: 'different each run' })); return m.situations().length === 0; })());
const west = [{ element: 'a small model chooses', threshold: 0 }];
const weightsFor = async (place) => {   // a chooser trained to answer one place for every situation
  const t = new TensorFlowChooser(TensorFlowChooser.create(4, 4, 2), () => [0, 0, 0, 0], 0);
  await t.train(Array.from({ length: 30 }, (_, i) => ({ id: `${i}`, features: [i / 30, (i * 7 % 30) / 30, (i * 3 % 30) / 30, 0], place })), 4, 80, 1);
  const w = t.getWeights(); t.dispose(); return w;
};
const trainedLeft = { ...sitConfig, rule: [{ ...west[0], weights: await weightsFor(2) }] };
const history = async (config) => { const m = runModel(config); const h = []; for (let i = 0; i < 6; i++) { await m.step(); h.push(JSON.stringify(m.state().agents.map((a) => [a.x, a.y]))); } m.dispose(); return h.join('|'); };
check('a small model with weights acts from them: always left, every agent moves left or stays', await (async () => {
  const m = runModel(trainedLeft); const before = m.state().agents.map((a) => a.x); await m.step(); const after = m.state().agents.map((a) => a.x);
  m.dispose(); return after.every((x, i) => x === before[i] || x === (before[i] + 14) % 15) && after.filter((x, i) => x !== before[i]).length >= 15; })());
check('a small model with weights repeats from its seed', (await history(trainedLeft)) === (await history(trainedLeft)));
check('an untrained small model repeats from its seed too, and differs from the trained one', (await history(sitConfig)) === (await history(sitConfig)) && (await history(sitConfig)) !== (await history(trainedLeft)));
check('weights of the wrong size are refused, naming the rule', throwsWith(() => runModel({ ...sitConfig, rule: [{ ...west[0], weights: [[1], [2]] }] }), ['a small model chooses', 'weights']));

// ---- the config: refusals by name ----------------------------------------------------------------------------------------------
check('an element not in the syntax is refused, by name', throwsWith(() => runModel({ ...crowd({ element: 'stays put' }), edges: { element: 'melt away' } }), ['melt away', 'edges']));
check('a section the syntax does not have is refused, by name', throwsWith(() => runModel({ ...crowd({ element: 'stays put' }), weather: { element: 'rain' } }), ['weather']));
check('two kinds with three kinds named is refused', throwsWith(() => runModel({ ...crowd({ element: 'stays put' }), 'kinds of agent': { element: 'two kinds', kinds: [{ name: 'a', count: 1 }, { name: 'b', count: 1 }, { name: 'c', count: 1 }] } }), ['two kinds']));
check('too few like me with nobody able to move on a grid is refused, by name', throwsWith(() => runModel(schelling(0.5, { moving: { red: { element: 'stays put' }, blue: { element: 'stays put' } } })), ['too few like me', 'moves to an empty cell']));
check('moves to an empty cell on a plane is refused, by name', throwsWith(() => runModel(crowd({ element: 'moves to an empty cell when unhappy' })), ['moves to an empty cell', 'grid']));
check('a moving section naming a kind that does not exist is refused', throwsWith(() => runModel({ ...crowd({ element: 'stays put' }), moving: { ghost: { element: 'wanders' } } }), ['ghost']));
check('the handle has step, reset, state and metrics', (() => { const m = runModel(crowd({ element: 'wanders' })); return ['step', 'reset', 'state', 'metrics', 'neighbours'].every((k) => typeof m[k] === 'function'); })());

console.log(`\n${passed}/${total} passed`);
process.exit(passed === total ? 0 : 1);
