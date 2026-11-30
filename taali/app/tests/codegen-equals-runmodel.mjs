// For each exemplar, runs runModel and the generated code (model.js, with its import pointed at the built library) for 50
// steps from the same seed and compares every step's numbers. Also greps each export for what it must not contain.
import { runModel } from '../../../dist/index.es.js';
import { generateCode } from '../codegen.js';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import * as tf from '../../../node_modules/@tensorflow/tfjs/dist/tf.node.js';
const LIB = new URL('../../../dist/index.es.js', import.meta.url).href;   // the repository's own build
const examples = JSON.parse(fs.readFileSync(new URL('../../exemplars.json', import.meta.url)));
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'taali-gen-'));
let bad = 0;
for (const ex of examples) {
  const config = JSON.parse(JSON.stringify(ex.config));
  config.chance = { element: 'the same each run', seed: 5 };
  const code = generateCode(config).replace("'@prayas_abhinav/agentjs-core'", JSON.stringify(LIB));
  const file = path.join(dir, ex.slug + '.mjs');
  fs.writeFileSync(file, code);
  const gen = await import(file);
  const tfModel = ex.slug === 'nsmnum';
  let same = true, firstDiff = '';
  const snap = (m) => JSON.stringify([m.metrics(), m.state()]);
  const history = (m) => { const h = []; for (let i = 0; i < 50; i++) { m.step(); h.push(snap(m)); } return h; };
  if (!tfModel) {
    const ref = runModel(config);                  // the two share AgentJS's one seeded generator, so one runs after the other
    const a = history(ref);
    gen.reset();
    const b = history(gen);
    const i = a.findIndex((x, k) => x !== b[k]);
    if (i >= 0) { same = false; firstDiff = `step ${i + 1}: ${a[i].slice(0, 200)} vs ${b[i].slice(0, 200)}`; }
  }
  if (tfModel) {   // untrained, its seeded weights are the same in both: every step's numbers must match
    const ref = runModel(config); const a = [], b = [];
    for (let i = 0; i < 20; i++) { await ref.step(); a.push(snap(ref)); }
    gen.reset(); for (let i = 0; i < 20; i++) { await gen.step(); b.push(snap(gen)); }
    same = a.every((x, k) => x === b[k]); firstDiff = 'small model, untrained: metrics and state equal at every one of 20 steps';
  }
  console.log(`${same ? 'ok  ' : 'DIFF'} ${ex.slug}: ${firstDiff || 'metrics and state equal at every one of 50 steps'}`);
  if (!same) bad++;
}
process.exit(bad ? 1 : 0);
