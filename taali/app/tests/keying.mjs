// Keying in taali (keying.js), in Node against the built library. The expectations were written before the code.
//  - the gate's arithmetic, on made-up key sets: one that passes, one that fails on the count, one on one action's count, two on the margin
//  - training on keys that follow a clear rule passes the gate; training on random keys does not
//  - the latest key for a situation wins; a key can be changed and deleted
//  - keys and trained weights survive a JSON and a YAML round trip, and a model whose keys changed is no longer trained
//  - the exported code, with its weights embedded, takes the same steps as runModel
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import yaml from '../../../node_modules/js-yaml/dist/js-yaml.mjs';
import * as lib from '../../../dist/index.es.js';
import { GATE, ACTIONS, latestKeys, keyCounts, decide, trainAndCheck, applyResult, passes, withKeys, describe } from '../keying.js';
import { generateCode } from '../codegen.js';
const LIB = new URL('../../../dist/index.es.js', import.meta.url).href;

let passed = 0, total = 0;
const check = (name, ok) => { total++; if (ok) passed++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}`); };
const rng = (seed) => lib.seededGenerator(seed);

// ---- made-up key sets for the gate's arithmetic ----
const keyed = (key, n, from = 0) => Array.from({ length: n }, (_, i) => ({ id: `k${key}-${from + i}`, features: [0, 0, 0, 0], key }));
const set = (...perAction) => perAction.flatMap((n, a) => keyed(a + 1, n));
const good = { trained: 0.9, majority: 0.3, untrained: 0.2 };
check('the gate is the proposal in one place: 30 keys, 5 for each of the 4 actions, 20 points over both baselines', GATE.minKeys === 30 && GATE.minPerAction === 5 && GATE.overMajority === 0.2 && GATE.overUntrained === 0.2 && ACTIONS.length === 4);
check('a set that passes: 40 keys, 10 each, 90% against 30% and 20%', decide(keyCounts(set(10, 10, 10, 10), 4), good).passed);
check('29 keys fail on the count, however well it scores', (() => { const d = decide(keyCounts(set(8, 7, 7, 7), 4), good); return !d.passed && !d.enoughKeys && d.moreKeys === 1; })());
check('30 keys pass the count', decide(keyCounts(set(8, 8, 7, 7), 4), good).enoughKeys);
check('40 keys with one action keyed 4 times fail on that action, which is named', (() => { const d = decide(keyCounts(set(14, 14, 8, 4), 4), good); return !d.passed && d.needPerAction.join() === '0,0,0,1'; })());
check('a key set that uses only two actions fails on the other two', (() => { const d = decide(keyCounts(set(20, 20, 0, 0), 4), good); return !d.passed && d.needPerAction.join() === '0,0,5,5'; })());
check('15 points over the most common key fails on the margin', (() => { const d = decide(keyCounts(set(10, 10, 10, 10), 4), { trained: 0.45, majority: 0.3, untrained: 0.1 }); return !d.passed && !d.overMajority && d.overUntrained; })());
check('15 points over the untrained chooser fails on the margin', (() => { const d = decide(keyCounts(set(10, 10, 10, 10), 4), { trained: 0.5, majority: 0.2, untrained: 0.35 }); return !d.passed && d.overMajority && !d.overUntrained; })());
check('exactly 20 points over both passes', decide(keyCounts(set(10, 10, 10, 10), 4), { trained: 0.5, majority: 0.3, untrained: 0.3 }).passed);
check('with no scores yet, a set that has the keys is not passed', !decide(keyCounts(set(10, 10, 10, 10), 4), null).passed);

// ---- latest key wins, change, delete ----
const k = (id, key) => ({ id, features: [0.1, 0.2, 0.3, 0.4], key });
check('the latest key for a situation wins', (() => { const l = latestKeys([k('a', 1), k('b', 2), k('a', 4)]); return l.length === 2 && l.find((x) => x.id === 'a').key === 4; })());
check('keys of 0 are none and stay in', latestKeys([k('a', 0)]).length === 1 && keyCounts([k('a', 0)], 4).none === 1);
check('a key outside 0 to 4 is left out, never guessed', latestKeys([k('a', 9), k('b', 2)]).length === 1);
const rule0 = { element: 'a small model chooses', threshold: 0 };
check('withKeys: a changed or deleted key leaves the rule untrained, with the keys it now has', (() => {
  const r = { ...rule0, trained: true, weights: [[1]], trainedOn: 'x', measured: {}, keys: [k('a', 1)] };
  const changed = withKeys(r, [k('a', 2)]), gone = withKeys(r, []);
  return changed.keys[0].key === 2 && !changed.trained && !('weights' in changed) && !('trainedOn' in changed) && gone.keys === undefined && !gone.trained;
})());
check('the words for a situation say the numbers a student reads', describe({ features: [0.31, 0.8, 0.72, 0.5], energy: 31, neighbours: 8, likeNeighbours: 4 }) === 'across 0.31, down 0.80, opinion 0.72, energy 31, 4 of 8 neighbours like me');

// ---- training: a clear rule passes, random keys do not ----
// a student's rule on what the sheet shows: opinion above a half goes left if across is past the middle, otherwise up; the rest right or down
const rule = (f) => (f[2] > 0.5 ? (f[0] > 0.5 ? 3 : 1) : (f[0] > 0.5 ? 4 : 2));
const situation = (next, i) => ({ id: `s${i}`, features: [next(), next(), next(), Math.floor(next() * 9) / 8] });
const clear = (n, seed) => { const next = rng(seed); return Array.from({ length: n }, (_, i) => { const s = situation(next, i); return { ...s, key: rule(s.features) }; }); };
const noise = (n, seed) => { const next = rng(seed), label = rng(seed + 500); return Array.from({ length: n }, (_, i) => { const s = situation(next, i); return { ...s, key: 1 + Math.floor(label() * 4) }; }); };
const t0 = Date.now();
const clearResult = await trainAndCheck(clear(60, 1), lib);
check(`training on 60 keys that follow a clear rule passes the gate (${(clearResult.scores.trained * 100).toFixed(0)}% held out against ${(clearResult.scores.majority * 100).toFixed(0)}% and ${(clearResult.scores.untrained * 100).toFixed(0)}%, ${Date.now() - t0} ms)`, clearResult.gate.passed && clearResult.weights.length === 4);
check('the scores are of held-out keys: k-fold, 5 folds, and the held-out agreement is not above what a trained model gets on its own keys', clearResult.scores.folds === 5 && clearResult.scores.trained <= 1);
let noisePassed = 0;
for (let seed = 1; seed <= 6; seed++) if ((await trainAndCheck(noise(60, seed), lib)).gate.passed) noisePassed++;
check(`training on random keys passes the gate in none of 6 tries (${noisePassed} passed)`, noisePassed === 0);
// from 0.3.5: the commonest key never counts for less than its share, and nones that are easy to tell do not hide guessed moves
check('the commonest key counts for its share of the keys', (await trainAndCheck(noise(60, 1).map((x, i) => ({ ...x, key: 1 + (i % 4) })), lib)).scores.majority === 0.25);
const label = rng(77), hidden = noise(120, 9).map((x, i) => (i % 2 ? { ...x, features: [x.features[0], x.features[1], 0.02, 0], key: 0 } : { ...x, features: [x.features[0], x.features[1], 0.98, 1], key: 1 + Math.floor(label() * 4) }));
const h = await trainAndCheck(hidden, lib);
check(`easy nones and guessed moves are refused (${Math.round(h.scores.trained * 100)}% in all, ${Math.round(h.scores.named.trained * 100)}% on the moves)`, !h.gate.overNamed && !h.gate.passed);
check('a model measured before 0.3.5 keeps its result', decide(keyCounts(set(10, 10, 10, 10), 4), good).passed);
// from 0.3.6: a model that hardly ever says none is refused
for (const seed of [1, 4]) {
  const few = clear(80, seed).map((x, i) => (i % 8 ? x : { ...x, key: 0 })), r = await trainAndCheck(few, lib), { enoughNone, passed: p, ...others } = r.gate;
  check(`10 nones that look like the moves are not hidden by the moves (${Math.round(r.scores.nones.right * 10)} of 10 came out none, ${Math.round(r.scores.trained * 100)}% in all)`, others.overMajority && others.overUntrained && others.overNamed && !enoughNone && !p);
}
check('nones it can tell are counted right', h.scores.nones.right > 0.9);
const again = await trainAndCheck(clear(60, 1), lib);
check('the same keys give the same weights and scores twice', JSON.stringify(again.weights) === JSON.stringify(clearResult.weights) && JSON.stringify(again.scores) === JSON.stringify(clearResult.scores));
check('too few keys are not trained at all: the gate fails on the count and says so', await (async () => { const r = await trainAndCheck(clear(20, 2), lib); return !r.gate.passed && r.weights === null && r.scores === null && !r.gate.enoughKeys; })());
check('a key set that uses only two actions is not trained, and names what is missing', await (async () => { const rows = clear(80, 3).filter((r) => r.key <= 2); const r = await trainAndCheck(rows, lib); return !r.gate.passed && r.weights === null && r.gate.needPerAction[2] === 5 && r.gate.needPerAction[3] === 5; })());

// ---- the rule as taali keeps it: trained, saved, opened, changed ----
const trainedRule = applyResult({ ...rule0, keys: clear(60, 1) }, clearResult);
check('a rule that passed is marked trained, with weights, keys and what was measured', trainedRule.trained === true && trainedRule.weights.length === 4 && trainedRule.keys.length === 60 && trainedRule.measured.trained === clearResult.scores.trained && passes(trainedRule));
check('a rule that failed the gate is not trained, whatever it carries', !passes(applyResult({ ...rule0, keys: noise(60, 1) }, await trainAndCheck(noise(60, 1), lib))) && !passes(rule0) && !passes({ ...rule0, trained: true }));
check('a trained flag with the keys changed is not trained', !passes({ ...trainedRule, keys: [...trainedRule.keys.slice(1), { ...trainedRule.keys[0], key: 1 + (trainedRule.keys[0].key % 4) }] }));
check('a trained flag with the weights changed is not trained', !passes({ ...trainedRule, weights: trainedRule.weights.map((w, i) => (i === 0 ? w.map((v) => v + 0.1) : w)) }));
const model = { name: 'a small model', rule: [trainedRule] };
const viaJson = JSON.parse(JSON.stringify(model)), viaYaml = yaml.load(yaml.dump(model, { lineWidth: 100, noRefs: true }));
check('keys and weights survive a JSON round trip, and the rule is still trained', JSON.stringify(viaJson) === JSON.stringify(model) && passes(viaJson.rule[0]));
check('keys and weights survive a YAML round trip, and the rule is still trained', JSON.stringify(viaYaml) === JSON.stringify(model) && passes(viaYaml.rule[0]));

// ---- the exported code, weights embedded, takes the same steps as runModel ----
const config = { name: 'a small model', space: { element: 'a grid of cells', width: 25, height: 25 }, edges: { element: 'wrap round' }, 'kinds of agent': { element: 'two kinds', kinds: [{ name: 'teal', count: 30, opinion: [0, 1], energy: [50, 100] }, { name: 'plum', count: 30, opinion: [0, 1], energy: [50, 100] }] },
  noticing: { element: 'the eight cells around' }, rule: [trainedRule], turns: { element: 'one by one, in a new random order each step' }, watching: [{ element: 'the picture' }], chance: { element: 'the same each run', seed: 3 } };
const code = generateCode(config);
check('the code carries the weights and the keys as a comment block, and never runModel or taali', code.includes('WEIGHTS') && /keys/i.test(code) && !/runModel/.test(code) && (code.match(/taali/gi) || []).length <= 1 && code.includes(' across ') && code.includes('opinion'));
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'taali-key-'));
const file = path.join(dir, 'model.mjs'); fs.writeFileSync(file, code.replace("'@prayas_abhinav/agentjs-core'", JSON.stringify(LIB)));
const gen = await import(file);
const snap = (m) => JSON.stringify([m.metrics(), m.state()]);
const runSteps = async (m, n) => { const h = []; for (let i = 0; i < n; i++) { await m.step(); h.push(snap(m)); } return h; };
const ref = lib.runModel(config);
const a = await runSteps(ref, 30); gen.reset(); const b = await runSteps(gen, 30);
const diff = a.findIndex((x, i) => x !== b[i]);
check(`the exported model.js and runModel give the same metrics and places at every one of 30 steps${diff >= 0 ? ' (differ at step ' + (diff + 1) + ')' : ''}`, diff < 0);
const untrained = lib.runModel({ ...config, rule: [{ element: 'a small model chooses', threshold: 0 }] });
check('and the trained model is not the untrained one: its run differs', (await runSteps(untrained, 30)).join() !== a.join());
ref.dispose(); untrained.dispose(); fs.rmSync(dir, { recursive: true });

console.log(`\n${passed}/${total} passed`);
process.exit(passed === total ? 0 : 1);
