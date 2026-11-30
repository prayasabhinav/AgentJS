// The generated code against runModel for models the five exemplars do not cover: every rule, mover, connection, turn, edge and ending.
import { runModel } from '../../../dist/index.es.js';
import { generateCode } from '../codegen.js';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const LIB = new URL('../../../dist/index.es.js', import.meta.url).href;   // the repository's own build
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'taali-more-'));
const two = (a, b, x = {}) => ({ element: 'two kinds', kinds: [{ name: 'teal', count: a, ...x }, { name: 'plum', count: b, ...x }] });
const one = (n, x = {}) => ({ element: 'one kind', kinds: [{ name: 'teal', count: n, ...x }] });
const T = { element: 'one by one, in a new random order each step' };
const cases = {
  'pass it on, all at once, ring': { space: { element: 'connections only' }, 'kinds of agent': { element: 'two kinds', kinds: [{ name: 'teal', count: 2 }, { name: 'plum', count: 38 }] }, noticing: { element: 'those it is connected to' }, connections: { element: 'a ring', reach: 2 }, rule: [{ element: 'pass it on', spreads: 'teal', chance: 0.6 }], turns: { element: 'all at once' } },
  'copy the majority, at random links': { space: { element: 'connections only' }, 'kinds of agent': two(25, 25), noticing: { element: 'those it is connected to' }, connections: { element: 'at random', chance: 0.2 }, rule: [{ element: 'copy the majority' }], turns: T, ending: { element: 'stops after a number of steps', steps: 30 } },
  'to the nearest, meet halfway, same order': { space: { element: 'connections only' }, 'kinds of agent': one(30), noticing: { element: 'those it is connected to' }, connections: { element: 'to the nearest', count: 3 }, rule: [{ element: 'meet halfway', tolerance: 0.4 }], turns: { element: 'one by one, in the same order each step' } },
  'keeps away on a plane, bounce': { space: { element: 'an open plane', width: 200, height: 200 }, edges: { element: 'bounce back' }, 'kinds of agent': one(50), noticing: { element: 'anyone within a distance', distance: 25 }, moving: { teal: { element: 'keeps away from others', strength: 1 } }, rule: [], turns: T },
  'fall out, goes towards': { space: { element: 'an open plane', width: 100, height: 100 }, edges: { element: 'fall out' }, 'kinds of agent': one(40), noticing: { element: 'anyone within a distance', distance: 25 }, moving: { teal: { element: 'goes towards a place', x: 4, y: 0.5, strength: 3 } }, rule: [], turns: T },
  'keeps away on a grid, wrap': { space: { element: 'a grid of cells', width: 12, height: 12 }, edges: { element: 'wrap round' }, 'kinds of agent': one(50), noticing: { element: 'the four cells around' }, moving: { teal: { element: 'keeps away from others' } }, rule: [], turns: T },
  'grid wanders and goes towards, fall out': { space: { element: 'a grid of cells', width: 12, height: 12 }, edges: { element: 'fall out' }, 'kinds of agent': two(30, 30), noticing: { element: 'the eight cells around' }, moving: { teal: { element: 'wanders' }, plum: { element: 'goes towards a place', x: 0.1, y: 0.9, reach: 8 } }, rule: [], turns: T },
  'schelling all at once, scoped rule': { space: { element: 'a grid of cells', width: 14, height: 14 }, edges: { element: 'wrap round' }, 'kinds of agent': two(70, 70), noticing: { element: 'the eight cells around' }, moving: { teal: { element: 'moves to an empty cell when unhappy' }, plum: { element: 'stays put' } }, rule: [{ element: 'too few like me, so I move', threshold: 0.5, kinds: ['teal'] }], turns: { element: 'all at once' }, ending: { element: 'stops when nothing changes' } },
};
let bad = 0;
for (const [name, base] of Object.entries(cases)) {
  const config = { ...base, chance: { element: 'the same each run', seed: 9 } };
  const file = path.join(dir, name.replace(/\W+/g, '-') + '.mjs');
  fs.writeFileSync(file, generateCode(config).replace("'@prayas_abhinav/agentjs-core'", JSON.stringify(LIB)));
  const gen = await import(file); const ref = runModel(config);
  const hist = (m) => { const h = []; for (let i = 0; i < 40; i++) { m.step(); h.push(JSON.stringify([m.metrics(), m.state()])); } return h; };
  const a = hist(ref); gen.reset(); const b = hist(gen);
  const i = a.findIndex((x, k) => x !== b[k]);
  console.log(`${i < 0 ? 'ok  ' : 'DIFF'} ${name}${i < 0 ? '' : ' at step ' + (i + 1) + ': ' + a[i].slice(0, 150) + ' vs ' + b[i].slice(0, 150)}`);
  if (i >= 0) bad++;
}
process.exit(bad ? 1 : 0);
