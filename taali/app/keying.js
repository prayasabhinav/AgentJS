// Keying in taali: a student keys situations from their own model, a small model is trained on those keys alone, and the model
// can be exported only when training shows a difference a person can see. No DOM here, so Node tests run the same code.
// `lib` is AgentJS (the page imports it; the tests import the repository's build).

// The gate. These numbers are a proposal for Prayas to set (30 November 2026); change them here and nowhere else.
export const GATE = {
  minKeys: 30,          // keys in all
  minPerAction: 5,      // keys for each action in the list
  overMajority: 0.2,    // held-out agreement must beat always answering the most common key by this much (20 points)
  overUntrained: 0.2,   // and beat an untrained chooser by this much
  noneRight: 0.5,       // where at least minPerAction keys are none, this share of them must come out none
};
export const ACTIONS = ['up', 'down', 'left', 'right'];   // the places in the small model's list, as runModel's CHOICES have them
export const FOLDS = 5;                                   // agreement is measured on keys held out of training, 5-fold
const EPOCHS = 200, TRAIN_SEED = 7, FOLD_SEED = 11;       // fixed, so the same keys give the same weights and scores
const READS = 4;                                          // across, down, opinion, share of neighbours like it

// ---- keys: {id, features, key, text}; key 1 to 4 is an action's place counted from 1, 0 is none ----
const valid = (k) => k && typeof k.id === 'string' && Number.isInteger(k.key) && k.key >= 0 && k.key <= ACTIONS.length && Array.isArray(k.features) && k.features.length === READS;
// The latest key for a situation wins: a later entry replaces an earlier one. Anything outside the list is left out, never guessed.
export function latestKeys(list = []) {
  const latest = new Map();
  for (const k of list) if (valid(k)) { latest.delete(k.id); latest.set(k.id, k); }
  return [...latest.values()];
}
export function keyCounts(keys, actions = ACTIONS.length) {
  const perAction = Array(actions).fill(0);
  let none = 0;
  for (const k of keys) if (k.key === 0) none++; else perAction[k.key - 1]++;
  return { total: keys.length, perAction, none };
}

// ---- the gate's arithmetic: counts and scores in, what is still needed out ----
export function decide(counts, scores) {
  const moreKeys = Math.max(0, GATE.minKeys - counts.total);
  const needPerAction = counts.perAction.map((n) => Math.max(0, GATE.minPerAction - n));
  const enoughKeys = moreKeys === 0, enoughPerAction = needPerAction.every((n) => n === 0);
  const beats = (baseline, margin) => Boolean(scores) && scores.trained - baseline >= margin - 1e-9;   // the small epsilon lets exactly 20 points pass
  const overMajority = beats(scores?.majority, GATE.overMajority), overUntrained = beats(scores?.untrained, GATE.overUntrained);
  // A model can get every easy none right and guess among the actions, and its total hides that. scores.named is missing on models
  // measured before 0.3.5, and null where no key is none.
  const named = scores?.named, overNamed = !named || named.trained - named.majority >= GATE.overMajority - 1e-9;
  // A model that hardly ever says none passes on its moves alone. scores.nones is missing on models measured before 0.3.6.
  const nones = scores?.nones, enoughNone = !nones || nones.keys < GATE.minPerAction || nones.right >= GATE.noneRight;
  return { passed: enoughKeys && enoughPerAction && overMajority && overUntrained && overNamed && enoughNone, enoughKeys, enoughPerAction, moreKeys, needPerAction, overMajority, overUntrained, overNamed, enoughNone };
}

// ---- training and measuring ----
const placeOf = (k) => (k.key === 0 ? ACTIONS.length : k.key - 1);   // the output a key teaches; the last is none
const rowOf = (k) => ({ id: k.id, features: k.features, place: k.key === 0 ? null : k.key - 1 });
const chooserWith = (lib, seed) => new lib.TensorFlowChooser(lib.TensorFlowChooser.create(READS, ACTIONS.length, seed), () => [], 0);
const shuffled = (lib, n, seed) => { const next = lib.seededGenerator(seed), a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// Trains on the keys alone and measures on keys held out: FOLDS-fold, each key held out once, never trained on when it is scored.
// Returns the latest keys, their counts, the three agreements, the gate and the weights of a chooser trained on all of them.
export async function trainAndCheck(list, lib) {
  const keys = latestKeys(list), counts = keyCounts(keys);
  const early = decide(counts, null);
  if (!early.enoughKeys || !early.enoughPerAction) return { keys, counts, scores: null, gate: early, weights: null };
  const folds = shuffled(lib, keys.length, FOLD_SEED).map((index, n) => ({ index, fold: n % FOLDS }));
  let trained = 0, namedRight = 0;
  for (let f = 0; f < FOLDS; f++) {
    const held = folds.filter((x) => x.fold === f).map((x) => keys[x.index]), rest = folds.filter((x) => x.fold !== f).map((x) => keys[x.index]);
    const chooser = chooserWith(lib, TRAIN_SEED);
    await chooser.train(rest.map(rowOf), ACTIONS.length, EPOCHS, TRAIN_SEED);
    const answers = await chooser.answers(held.map((k) => k.features));
    const right = held.filter((k, i) => answers[i] === placeOf(k));
    trained += right.length;
    namedRight += right.filter((k) => k.key !== 0).length;
    chooser.dispose();
  }
  const blank = chooserWith(lib, lib.UNTRAINED_SEED);
  const guesses = await blank.answers(keys.map((k) => k.features));
  const untrained = keys.filter((k, i) => guesses[i] === placeOf(k)).length;
  blank.dispose();
  const final = chooserWith(lib, TRAIN_SEED);
  await final.train(keys.map(rowOf), ACTIONS.length, EPOCHS, TRAIN_SEED);
  const weights = final.getWeights();
  final.dispose();
  // The commonest key's share of all the keys. Counted fold by fold, as it was before 0.3.5, it came out far below its share when the
  // actions were nearly even, and guessing could beat it.
  const most = Math.max(...counts.perAction), acted = keys.length - counts.none;
  const named = counts.none ? { trained: namedRight / acted, majority: most / acted, keys: acted } : null;
  const nones = counts.none ? { keys: counts.none, right: (trained - namedRight) / counts.none } : null;
  const scores = { trained: trained / keys.length, majority: Math.max(most, counts.none) / keys.length, named, nones, untrained: untrained / keys.length, folds: FOLDS, keys: keys.length };
  return { keys, counts, scores, gate: decide(counts, scores), weights };
}

// ---- the rule as the model keeps it ----
const hashOf = (keys, weights) => {
  const text = JSON.stringify([latestKeys(keys).map((k) => [k.id, k.features, k.key]), weights]);
  let h = 2166136261; for (const ch of text) h = Math.imul(h ^ ch.codePointAt(0), 16777619) >>> 0;
  return h.toString(36);
};
const bare = (rule) => { const { trained, weights, trainedOn, measured, ...rest } = rule; return rest; };
// The rule trained and checked: marked trained, with its weights and what was measured, only when the gate was passed.
export function applyResult(rule, result) {
  const out = { ...bare(rule), keys: result.keys };
  if (!result.keys.length) delete out.keys;
  if (result.gate.passed) Object.assign(out, { trained: true, weights: result.weights, measured: result.scores, trainedOn: hashOf(result.keys, result.weights) });
  return out;
}
// Changed keys leave the rule untrained: the weights belonged to the keys before.
export function withKeys(rule, keys) {
  const out = { ...bare(rule), keys: latestKeys(keys) };
  if (!out.keys.length) delete out.keys;
  return out;
}
// Trained means marked so, with weights, and the weights and keys are the ones that were checked together.
export const passes = (rule) => rule?.trained === true && Array.isArray(rule.weights) && Array.isArray(rule.keys) && rule.trainedOn === hashOf(rule.keys, rule.weights);

// ---- the sheet: situations from the student's own model, in words, with no model answer on them ----
export const describe = ({ features: [across, down, opinion], energy, neighbours, likeNeighbours }) =>
  `across ${across.toFixed(2)}, down ${down.toFixed(2)}, opinion ${opinion.toFixed(2)}, energy ${Math.round(energy)}, ` + (neighbours ? `${likeNeighbours} of ${neighbours} neighbours like me` : 'no neighbours');
const idOf = (features) => features.map((v) => v.toFixed(3)).join(',');
// Runs a copy of the model with its small model untrained, from a seed, and takes some agents at each of some steps.
export async function sheetItems(config, library, { seed = 1, steps = 30, each = 8 } = {}) {
  const copy = JSON.parse(JSON.stringify(config));
  copy.rule = copy.rule.map((r) => bare(r));
  copy.chance = { element: 'the same each run', seed };
  const model = library.runModel(copy), next = library.seededGenerator(seed + 1000), seen = new Map();
  try {
    for (let s = 0; s < steps && !model.ended; s++) {
      const pool = model.situations(), picked = new Set();
      while (picked.size < Math.min(each, pool.length)) picked.add(Math.floor(next() * pool.length));
      for (const i of picked) { const x = pool[i], id = idOf(x.features); if (!seen.has(id)) seen.set(id, { id, features: x.features, text: describe(x) }); }
      await model.step();
    }
  } finally { model.dispose(); }
  return [...seen.values()];
}

// ---- the visible difference: the same model, from the same seed, with the untrained chooser and with the trained one ----
// The shown number is how many agents move in a step, averaged over the run; a chooser taught to move moves them, an untrained one answers none for many.
export async function compareRuns(config, library, steps = 60) {
  const seed = config.chance?.seed ?? 1;
  const small = config.rule.find((r) => r.element === 'a small model chooses');
  const run = async (rule) => {
    const model = library.runModel({ ...JSON.parse(JSON.stringify(config)), rule: config.rule.map((r) => (r === small ? rule : r)), chance: { element: 'the same each run', seed } });
    let moved = 0, n = 0;
    try {
      for (; n < steps && !model.ended; n++) { await model.step(); moved += model.metrics().changed; }
      return { moved: n ? moved / n : 0, state: model.state() };
    } finally { model.dispose(); }
  };
  return { untrained: await run(bare(small)), trained: await run(small) };
}
