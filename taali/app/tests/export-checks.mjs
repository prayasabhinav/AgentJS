// The exported files: each model.js is run in Node against the built library for 50 steps (no drawing) and its metrics, the step
// number aside, must change at some step (a model whose numbers never move fails); the small model's export is the trained one from
// the browser run, and its generated code is also run against runModel from one seed; each export is grepped for what it must not contain; each present element type must have a comment naming it.
import fs from 'node:fs';
import { runModel } from '../../../dist/index.es.js';
import { generateCode } from '../codegen.js'; import path from 'node:path'; import os from 'node:os';
const LIB = new URL('../../../dist/index.es.js', import.meta.url).href;   // the repository's own build
const OUT = path.join(os.homedir(), 'work', 'taali-exports');
const examples = JSON.parse(fs.readFileSync(new URL('../../exemplars.json', import.meta.url)));
const TYPE_WORDS = { space: 'SPACE', edges: 'EDGES', 'kinds of agent': 'KINDS OF AGENT', noticing: 'NOTICING', moving: 'MOVING', connections: 'CONNECTIONS', rule: 'RULE', turns: 'TURNS', watching: 'WATCHING', ending: 'ENDING', chance: 'CHANCE' };
let bad = 0;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'taali-exp-'));
for (const ex of examples) {
  const file0 = ex.slug === 'nsmnum' ? 'nsmnum-trained' : ex.slug;   // an untrained small model cannot be exported; the keying browser run exports the trained one
  const code = fs.readFileSync(path.join(OUT, `${file0}.model.js`), 'utf8');
  const page = fs.readFileSync(path.join(OUT, `${file0}.html`), 'utf8');
  const file = path.join(tmp, ex.slug + '.mjs'); fs.writeFileSync(file, code.replace("'@prayas_abhinav/agentjs-core'", JSON.stringify(LIB)));
  const m = await import(file);
  const first = m.metrics(), seen = []; for (let i = 0; i < 50; i++) { await m.step(); seen.push(m.metrics()); } const last = m.metrics();
  const varies = (k) => k !== 'step' && seen.some((h) => JSON.stringify(h[k]) !== JSON.stringify(first[k]));
  const moved = last.step > first.step && Object.keys(first).some(varies);   // the step number always changes, so it proves nothing
  const libStart = page.indexOf('const AgentJS = (() => {'), libEnd = page.lastIndexOf('\n})();\n', page.indexOf(': an agent-based model written out as plain code'));
  const ownPage = page.slice(0, libStart) + page.slice(libEnd);   // the page without the inlined AgentJS source
  const libUrls = [...page.slice(libStart, libEnd).matchAll(/https?:\/\/[^\s"')<]+/g)].map((x) => x[0]);
  const urls = [...code.matchAll(/https?:\/\/[^\s"')]+/g)].map((x) => x[0]);
  const counts = {
    runModel_in_model_js: (code.match(/runModel/g) || []).length,
    taali_in_model_js_beyond_the_one_comment: Math.max(0, (code.match(/taali/gi) || []).length - 1),
    other_urls_in_model_js: urls.filter((u) => !u.startsWith('https://cdn.jsdelivr.net/npm/@prayas_abhinav/agentjs-core@')).length,
    runModel_in_page_outside_library: (ownPage.match(/runModel/g) || []).length,
    urls_in_page_outside_library: [...ownPage.replace(/<script>\s*\/\*\*[\s\S]*?<\/script>/, '').matchAll(/https?:\/\/[^\s"')<]+/g)].length,
    full_idiom: (code + page).includes('ek haath se nahi bajti') ? 1 : 0,
  };
  console.log('   ' + ex.slug + ': URL strings inside the inlined library source, none fetched: ' + libUrls.length);
  const missingTypes = Object.entries(TYPE_WORDS).filter(([t, w]) => {
    const present = t === 'kinds of agent' || t === 'space' || t === 'turns' || (t === 'moving' ? ex.config.moving : ex.config[t]);
    return present && !new RegExp('^\\s*//.*\\b' + w + '\\b', 'm').test(code);
  }).map(([t]) => t);
  const missingInPage = Object.entries(TYPE_WORDS).filter(([t, w]) => (t === 'moving' ? ex.config.moving : ex.config[t]) && !new RegExp('^\\s*//.*\\b' + w + '\\b', 'm').test(page)).map(([t]) => t);
  let same = true;
  if (ex.slug === 'nsmnum') {   // the trained model as the app wrote it: exported code and runModel, one seed, 30 steps
    const config = JSON.parse(fs.readFileSync(path.join(OUT, 'nsmnum-trained.json'), 'utf8'));
    config.chance = { element: 'the same each run', seed: 5 };
    const gf = path.join(tmp, 'seeded.mjs'); fs.writeFileSync(gf, generateCode(config).replace("'@prayas_abhinav/agentjs-core'", JSON.stringify(LIB)));
    const g = await import(gf), r = runModel(config);
    const history = async (m) => { const h = []; for (let i = 0; i < 30; i++) { await m.step(); h.push(JSON.stringify([m.metrics(), m.state()])); } return h; };
    const a = await history(r); g.reset(); const b = await history(g);   // one after the other: the two share AgentJS's one seeded generator
    same = a.every((x, i) => x === b[i]);
    console.log('   nsmnum trained: exported code and runModel ' + (same ? 'give the same metrics and places at every one of 30 steps' : 'DIFFER'));
  }
  const okay = same && moved && Object.values(counts).every((v) => v === 0) && missingTypes.length === 0 && missingInPage.length === 0;
  if (!okay) bad++;
  console.log(`${okay ? 'ok  ' : 'FAIL'} ${ex.slug}: metrics ${moved ? 'changed' : 'NEVER CHANGED'} over 50 steps (step ${first.step} -> ${last.step}, changed ${last.changed}); greps ${JSON.stringify(counts)}; types without a comment: model.js [${missingTypes}] page [${missingInPage}]`);
}
process.exit(bad ? 1 : 0);
