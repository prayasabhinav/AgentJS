// taali: a builder for agent-based models. Blocks are dragged onto slots; the model runs beside them with AgentJS's runModel.
// Rebuilt from ungli's structure (blocks, slots, dropOn, touch drag, a stored list, How it works, exemplars, #slug addresses).
// A model is one plain object, the config runModel reads. The YAML, the JSON, the code and the running model all come from it.
import * as lib from './lib/agentjs.es.js';
import { GATE, ACTIONS, FOLDS, latestKeys, keyCounts, decide, trainAndCheck, applyResult, withKeys, passes, sheetItems, compareRuns } from './keying.js';
import { generateCode } from './codegen.js';
import { helpSections } from './help.js';
import { drawPicture, drawLines, KIND_NAMES, KIND_COLOURS } from './drawing.js';
const { runModel } = lib;
// A small model that the student's keys have not trained, past the gate in keying.js, is not exported (Prayas, 30 November 2026: "dysfunctional nsmnum projects should not be exportable").
const smallRule = () => (cfg().rule || []).find((r) => r.element === 'a small model chooses');
const untrainedSmall = () => { const r = smallRule(); return Boolean(r) && !passes(r); };
const UNTRAINED = 'Not exported yet: the small model has not been trained on your keys. Press “Key situations” under its numbers and key until it says Passed.';

const SYN = JSON.parse(document.getElementById('syntax-data').textContent);
const EXEMPLARS = JSON.parse(document.getElementById('exemplars-data').textContent);
const TYPES = SYN.element_types;
const DRAWINGS = JSON.parse(document.getElementById('drawings-data').textContent);   // one drawing per element, from drawings.py
const $ = (id) => document.getElementById(id);
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
const button = (text, cls, fn, title) => { const b = el('button', cls, text); b.type = 'button'; b.onclick = fn; if (title) b.title = title; return b; };
const typeOf = (name) => TYPES.find((t) => t.name === name);
const copy = (o) => JSON.parse(JSON.stringify(o));
const INK = { ink: '#1d1b24', line: '#7b7784', faint: '#c9c6cf', colours: KIND_COLOURS };

// ---------- the numbers each block can be given, as sliders (never typed) ----------
const P = (k, label, min, max, step, def, fmt) => ({ k, label, min, max, step, def, fmt });
const PARAMS = {
  'space|a grid of cells': [P('width', 'cells across', 5, 60, 1, 30), P('height', 'cells down', 5, 60, 1, 30)],
  'space|an open plane': [P('width', 'wide', 200, 1000, 10, 600), P('height', 'high', 150, 700, 10, 400)],
  'noticing|anyone within a distance': [P('distance', 'how far it can see', 5, 200, 1, 32)],
  'connections|a ring': [P('reach', 'linked to this many on each side', 1, 6, 1, 2), P('shortcuts', 'chance a link is rewired to anyone', 0, 1, 0.01, 0, 'pc')],
  'connections|at random': [P('chance', 'chance any two are linked', 0, 0.5, 0.01, 0.1, 'pc')],
  'connections|to the nearest': [P('count', 'linked to this many nearest', 1, 8, 1, 3)],
  'rule|too few like me, so I move': [P('threshold', 'share of neighbours that must be like me', 0, 1, 0.05, 0.4, 'pc')],
  'rule|meet halfway': [P('tolerance', 'how close an opinion must be to count', 0, 1, 0.01, 0.3), P('pull', 'how far it moves towards them', 0.05, 1, 0.05, 0.5)],
  'rule|pass it on': [P('chance', 'chance a neighbour passes it on', 0, 1, 0.01, 0.5, 'pc')],
  'rule|rest when tired': [P('tired', 'rests below this energy', 0, 100, 1, 20), P('rested', 'carries on until this energy', 0, 100, 1, 80), P('recovery', 'energy gained a step of rest', 0.1, 5, 0.1, 1.5), P('spend', 'energy used by a move', 0, 2, 0.01, 0.3)],
  'rule|a small model chooses': [P('threshold', 'below this confidence, it answers none', 0, 1, 0.05, 0)],
  'ending|stops after a number of steps': [P('steps', 'steps', 10, 1000, 10, 100)],
  'chance|the same each run': [P('seed', 'seed', 1, 99, 1, 1)],
};
const MOVE_PARAMS = {
  'wanders': [P('strength', 'size of each push', 0.05, 2, 0.05, 0.5)],
  'goes towards a place': [P('x', 'place across', 0, 1, 0.05, 0.5), P('y', 'place down', 0, 1, 0.05, 0.5), P('reach', 'heads there from this near (0: from anywhere)', 0, 600, 10, 0), P('strength', 'how hard it pushes', 0.1, 3, 0.1, 0.6)],
  'keeps away from others': [P('strength', 'how hard it pushes away', 0.1, 3, 0.1, 0.5)],
};
const params = (type, element) => PARAMS[type + '|' + element] || [];
const defaults = (list) => Object.fromEntries(list.map((p) => [p.k, p.def]));
const section = (type, element) => ({ element, ...defaults(params(type, element)) });
const KIND_DEFAULT = (name, count) => ({ name, count, opinion: [0, 1], energy: [50, 100] });
const KIND_COUNT = { 'one kind': 1, 'two kinds': 2, 'several kinds': 3 };
const SINGLE = ['space', 'edges', 'noticing', 'connections', 'turns', 'ending', 'chance'];

// ---------- the model being made ----------
let doc = blank();
function blank() { return { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), config: {}, at: '' }; }
const cfg = () => doc.config;
const kindsOf = () => cfg()['kinds of agent']?.kinds ?? [];
const isSet = (type) => {
  const c = cfg();
  if (type === 'rule' || type === 'watching') return (c[type] || []).length > 0;
  if (type === 'moving') return Object.keys(c.moving || {}).length > 0;
  return Boolean(c[type]);
};
const missing = () => TYPES.filter((t) => t.need === 'essential' && !isSet(t.name)).map((t) => t.name);
const SHORT = { 'too few like me, so I move': 'too few like me', 'copy the majority': 'copy the majority', 'meet halfway': 'meet halfway', 'pass it on': 'pass it on', 'rest when tired': 'rest when tired', 'a small model chooses': 'a small model' };
const WHERE = { 'a grid of cells': 'a grid', 'an open plane': 'a plane', 'connections only': 'connections' };
function modelName() {
  const c = cfg();
  const rules = (c.rule || []).map((r) => SHORT[r.element]).join(' and ');
  if (!c.space) return rules ? rules : 'A new model';
  return (rules ? rules[0].toUpperCase() + rules.slice(1) : 'A model') + ' on ' + WHERE[c.space.element];
}
const mark6 = (text) => { let h = 2166136261; for (const ch of text) h = Math.imul(h ^ ch.codePointAt(0), 16777619) >>> 0; return h.toString(36).padStart(6, '0').slice(-6); };
const fileName = (ext, text) => modelName().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + mark6(text) + ext;
// What runModel is given: only what is placed, with the name from the blocks.
function runnable() {
  const c = copy(cfg());
  for (const k of ['rule', 'watching']) if (!c[k]?.length) delete c[k];
  if (c.moving && !Object.keys(c.moving).length) delete c.moving;
  for (const r of c.rule || []) if (r.kinds && !r.kinds.length) delete r.kinds;
  const m = c.moving || {};
  for (const [k, v] of Object.entries(m)) if (v.element === 'goes towards a place' && !v.reach) delete v.reach;
  c.name = modelName();
  return c;
}

// ---------- keeping models in this browser ----------
const KEY = 'taali-models';
const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } };
const write = (all) => { try { localStorage.setItem(KEY, JSON.stringify(all)); } catch (e) { toast('This browser would not keep the model. Save it as a file instead.'); } };
let keepTimer;
function keepNow() { clearTimeout(keepTimer); keepTimer = 0; doc.at = new Date().toISOString(); if (Object.keys(cfg()).length) write([doc, ...read().filter((d) => d.id !== doc.id)]); }
function keep() { clearTimeout(keepTimer); keepTimer = setTimeout(keepNow, 400); }
addEventListener('pagehide', () => { if (keepTimer) keepNow(); });   // a change made in the last moment before leaving the page is kept too

// ---------- placing blocks: one function, reached by a mouse drop or by a finger's drag ----------
function kindsFor(element) {
  const old = kindsOf();
  const n = KIND_COUNT[element];
  return Array.from({ length: n }, (_, i) => old[i] ? old[i] : KIND_DEFAULT(KIND_NAMES[i], element === 'one kind' ? 120 : 80));
}
function place(type, element, target) {
  const c = cfg();
  if (type === 'kinds of agent') c[type] = { element, kinds: kindsFor(element) };
  else if (SINGLE.includes(type)) c[type] = section(type, element);
  else if (type === 'watching') { if ((c.watching ||= []).some((w) => w.element === element)) return toast('That is already being watched.'); c.watching.push({ element }); }
  else if (type === 'rule') {
    if ((c.rule ||= []).some((r) => r.element === element)) return toast('That rule is already in.');
    const r = section('rule', element);
    if (element === 'pass it on') r.spreads = kindsOf()[0]?.name ?? KIND_NAMES[0];
    c.rule.push(r);
  } else if (type === 'moving') {
    if (!target) return toast('Drop a moving block on one of the kinds in the moving slot.');
    (c.moving ||= {})[target] = { element, ...defaults(MOVE_PARAMS[element] || []) };
  }
  tidy(); changed();
}
function remove(type, element, target) {
  const c = cfg();
  if (type === 'watching' || type === 'rule') c[type] = c[type].filter((x) => x.element !== element);
  else if (type === 'moving') delete c.moving[target];
  else delete c[type];
  tidy(); changed();
}
// Keep the rest of the model consistent with the kinds that exist.
function tidy() {
  const c = cfg(), names = kindsOf().map((k) => k.name);
  if (c.moving) for (const k of Object.keys(c.moving)) if (!names.includes(k)) delete c.moving[k];
  for (const r of c.rule || []) {
    if (r.kinds) r.kinds = r.kinds.filter((k) => names.includes(k));
    if (r.element === 'pass it on' && !names.includes(r.spreads)) r.spreads = names[0];
  }
}
function dropOn(v, part, name) {
  if (part !== v.dataset.slot) return toast('That block belongs in “' + part + '”.');
  place(part, name, v.dataset.kind);
}
function mouseDrag(c, part, name) {
  c.draggable = true;
  c.ondragstart = (e) => { if (helpHeld) { e.preventDefault(); return; } e.dataTransfer.setData('text/plain', JSON.stringify([part, name])); e.dataTransfer.effectAllowed = 'copy'; };
}
// On a phone the blocks wait in a tray along the bottom and the slots are up in the page, so while a finger carries a block the page
// scrolls: near the top of the screen it scrolls up, and near the tray's top edge (the window's foot when there is no tray) it scrolls
// down, but only once the finger has been up in the page, because leaving the tray crosses that edge. The drop is wherever the finger
// lifts.
function touchDrag(c, part, name) {
  c.onpointerdown = (e) => {
    if (e.pointerType === 'mouse') return;
    e.preventDefault();
    const ghost = c.cloneNode(true); ghost.classList.add('ghost'); document.body.append(ghost);
    let over = null, x = e.clientX, y = e.clientY, beenUp = false, live = true;
    const slotAt = () => { ghost.hidden = true; const v = document.elementFromPoint(x, y)?.closest('[data-slot]'); ghost.hidden = false; return v; };
    const mark = () => { const v = slotAt(); if (over !== v) { over?.classList.remove('over'); v?.classList.add('over'); over = v; } };
    const move = (ev) => { x = ev.clientX; y = ev.clientY; ghost.style.left = x + 'px'; ghost.style.top = y + 'px'; mark(); };
    const foot = () => { const tray = $('blocksPane'); return getComputedStyle(tray).position === 'fixed' && !tray.classList.contains('folded') ? tray.getBoundingClientRect().top : innerHeight; };
    const scroll = () => {
      if (!live) return;
      const edge = foot(); if (y < edge - 90) beenUp = true;
      const dy = y < 70 ? -Math.ceil((70 - y) / 4) : beenUp && y > edge - 60 ? Math.ceil((y - edge + 60) / 4) : 0;
      if (dy) { scrollBy(0, dy); mark(); }
      requestAnimationFrame(scroll);
    };
    const end = (ev) => {
      live = false; removeEventListener('pointermove', move); removeEventListener('pointerup', end); removeEventListener('pointercancel', end);
      if (ev.type === 'pointerup') { x = ev.clientX; y = ev.clientY; }
      const v = ev.type === 'pointerup' ? slotAt() : null;
      ghost.remove(); over?.classList.remove('over');
      if (v) dropOn(v, part, name);
    };
    move(e); addEventListener('pointermove', move); addEventListener('pointerup', end); addEventListener('pointercancel', end); requestAnimationFrame(scroll);
  };
}
// The "?" on a block, in the left pane and in a slot, as on boardgameBuilder's blocks: it opens the element's drawing and what it
// means, and never starts a drag or places anything.
let helpHeld = false;
addEventListener('pointerup', () => { helpHeld = false; }); addEventListener('dragend', () => { helpHeld = false; });
function help(part, name) {
  const q = button('?', 'help', (e) => { e.stopPropagation(); e.preventDefault(); explain(part, name); }, 'What does “' + name + '” mean?');
  q.draggable = false; q.setAttribute('aria-label', 'What “' + name + '” means');
  q.onpointerdown = (e) => { e.stopPropagation(); helpHeld = true; };
  return q;
}
function explain(part, name) {
  const type = TYPES.find((t) => t.name === part), x = type.elements.find((e) => e.name === name);
  dialog((box) => {
    box.classList.add('explain');
    const fig = el('div', 'drawing'); fig.innerHTML = DRAWINGS[part][name];
    box.append(el('p', 'eyebrow', part), el('h2', null, name), el('p', null, x.description), fig);
  });
}
function catchDrops(v) {
  v.ondragover = (e) => { e.preventDefault(); v.classList.add('over'); };
  v.ondragleave = () => v.classList.remove('over');
  v.ondrop = (e) => {
    e.preventDefault(); e.stopPropagation(); v.classList.remove('over');
    try { const [part, name] = JSON.parse(e.dataTransfer.getData('text/plain')); dropOn(v, part, name); } catch (err) { /* not a block */ }
  };
}

// ---------- the left pane: blocks, grouped by the 11 element types ----------
function blocks() {
  const root = $('parts'); root.replaceChildren();
  for (const t of TYPES) {
    const g = el('section', 'group');
    const h = el('h3'); h.append(el('span', null, t.name), el('em', t.need, t.need));
    g.append(h, el('p', 'what', t.description));
    for (const x of t.elements) {
      const b = el('div', 'block'); b.title = x.description; b.dataset.part = t.name; b.dataset.name = x.name;
      b.append(el('b', null, x.name), el('span', null, x.description), help(t.name, x.name));
      mouseDrag(b, t.name, x.name); touchDrag(b, t.name, x.name);
      g.append(b);
    }
    root.append(g);
  }
}

// ---------- the middle pane: the slots ----------
function slots() {
  const root = $('slots'); root.replaceChildren();
  const c = cfg();
  for (const t of TYPES) {
    const s = el('section', 'slot' + (t.need === 'essential' && !isSet(t.name) ? ' empty' : '')); s.dataset.slot = t.name;
    const h = el('h3'); h.append(el('span', null, t.name), el('em', t.need, t.need === 'essential' ? 'essential' : 'optional'));
    s.append(h, el('p', 'holds', t.holds + (t.helps ? ' · ' + t.helps : '')));
    const body = el('div', 'placed');
    const chip = (text, undo) => { const d = el('div', 'chip'); d.append(el('span', null, text), help(t.name, text), button('×', 'x', undo, 'Take this block out')); return d; };
    if (t.name === 'moving') {
      for (const k of kindsOf()) {
        const z = el('div', 'zone'); z.dataset.slot = 'moving'; z.dataset.kind = k.name; catchDrops(z);
        z.append(el('span', 'kn', k.name));
        const m = c.moving?.[k.name];
        if (m) z.append(chip(m.element, () => remove('moving', m.element, k.name))); else z.append(el('span', 'hint', 'drop a block here'));
        body.append(z);
      }
      if (!kindsOf().length) body.append(el('span', 'hint', 'decide the kinds of agent first'));
    } else if (t.name === 'rule' || t.name === 'watching') {
      for (const x of c[t.name] || []) body.append(chip(x.element, () => remove(t.name, x.element)));
      if (!(c[t.name] || []).length) body.append(el('span', 'hint', 'drop a block here'));
    } else if (c[t.name]) {
      body.append(chip(c[t.name].element, () => remove(t.name)));
    } else body.append(el('span', 'hint', 'drop a block here'));
    s.append(body);
    catchDrops(s);
    root.append(s);
  }
}

// ---------- the right pane: the numbers ----------
function slider(label, value, min, max, step, onInput, fmt) {
  const row = el('label', 'slide');
  const out = el('output');
  const show = (v) => { out.textContent = fmt === 'pc' ? Math.round(v * 100) + '%' : String(Math.round(v * 1000) / 1000); };
  const input = el('input'); input.type = 'range'; input.min = min; input.max = max; input.step = step; input.value = value;
  input.oninput = () => { show(Number(input.value)); onInput(Number(input.value)); };
  show(value);
  row.append(el('span', null, label), input, out);
  return row;
}
function pick(label, value, options, onChange) {
  const row = el('label', 'slide'); const s = el('select');
  for (const [v, text] of options) { const o = el('option', null, text); o.value = v; s.append(o); }
  s.value = value; s.onchange = () => onChange(s.value);
  row.append(el('span', null, label), s); return row;
}
function numbers() {
  const root = $('numbers'); root.replaceChildren();
  const c = cfg();
  const group = (title) => { const g = el('section', 'ngroup'); g.append(el('h4', null, title)); root.append(g); return g; };
  const sync = () => { keep(); schedule(); showModel(); };
  const set = (obj, k) => (v) => { obj[k] = v; sync(); };
  if (c.space && params('space', c.space.element).length) { const g = group('space · ' + c.space.element); for (const p of params('space', c.space.element)) g.append(slider(p.label, c.space[p.k], p.min, p.max, p.step, set(c.space, p.k), p.fmt)); }
  if (c['kinds of agent']) {
    for (const k of kindsOf()) {
      const g = group('kind · ' + k.name);
      g.append(slider('how many', k.count, 1, 600, 1, set(k, 'count')));
      const range = (key, label, lo, hi, st) => {
        g.append(slider(label + ', lowest', k[key][0], lo, hi, st, (v) => { k[key][0] = v; if (k[key][1] < v) k[key][1] = v; sync(); }));
        g.append(slider(label + ', highest', k[key][1], lo, hi, st, (v) => { k[key][1] = v; if (k[key][0] > v) k[key][0] = v; sync(); }));
      };
      range('opinion', 'starting opinion', 0, 1, 0.05); range('energy', 'starting energy', 0, 100, 5);
    }
  }
  for (const t of ['edges', 'noticing', 'connections', 'ending', 'chance']) {
    const s = c[t]; if (!s || !params(t, s.element).length) continue;
    const g = group(t + ' · ' + s.element);
    for (const p of params(t, s.element)) g.append(slider(p.label, s[p.k], p.min, p.max, p.step, set(s, p.k), p.fmt));
  }
  for (const [kind, m] of Object.entries(c.moving || {})) {
    const list = MOVE_PARAMS[m.element]; if (!list) continue;
    const g = group('moving · ' + kind + ' ' + m.element);
    for (const p of list) g.append(slider(p.label, m[p.k] ?? p.def, p.min, p.max, p.step, set(m, p.k), p.fmt));
    if (c.space?.element === 'an open plane') g.append(slider('top speed', m.speed ?? 2, 0.5, 5, 0.1, set(m, 'speed')));
  }
  for (const r of c.rule || []) {
    const g = group('rule · ' + r.element);
    for (const p of params('rule', r.element)) g.append(slider(p.label, r[p.k], p.min, p.max, p.step, set(r, p.k), p.fmt));
    if (r.element === 'pass it on') g.append(pick('the kind that spreads', r.spreads, kindsOf().map((k) => [k.name, k.name]), (v) => { r.spreads = v; sync(); }));
    if (kindsOf().length > 1) g.append(pick('applies to', (r.kinds || [])[0] || '', [['', 'every kind'], ...kindsOf().map((k) => [k.name, k.name])], (v) => { if (v) r.kinds = [v]; else delete r.kinds; sync(); }));
    if (r.element === 'a small model chooses') g.append(keyer());
  }
  if (!root.children.length) root.append(el('p', 'quiet', 'The sliders for the blocks you place appear here.'));
}

// ---------- the model: YAML, JSON, code ----------
let tab = 'yaml';
function showModel() {
  const box = $('modelText');
  for (const b of document.querySelectorAll('#tabs button')) b.classList.toggle('on', b.dataset.tab === tab);
  if (!Object.keys(cfg()).length) { box.textContent = 'Nothing yet. Place a block.'; return; }
  const c = runnable();
  if (tab === 'json') box.textContent = JSON.stringify(c, null, 2);
  else if (tab === 'yaml') box.textContent = window.jsyaml ? window.jsyaml.dump(c, { lineWidth: 100, noRefs: true }) : 'YAML needs js-yaml, which did not load. The JSON tab works.';
  else if (missing().length) box.textContent = '// Finish the model to see its code. Still to decide: ' + missing().join(', ') + '.';
  else if (untrainedSmall()) { box.textContent = '// ' + UNTRAINED; } else { try { box.textContent = generateCode(c, 'module'); } catch (e) { box.textContent = '// The code cannot be written for this combination: ' + e.message; } }
}

// ---------- running ----------
let model = null, running = false, busy = false, series = null, tfReady = null, token = 0, problem = '';
const stage = $('stage'), sctx = stage.getContext('2d');
const wants = (name) => (cfg().watching || []).some((w) => w.element === name);
function ensureTf() {
  if (window.tf) return Promise.resolve();
  return tfReady ||= new Promise((resolve, reject) => {
    const s = el('script'); s.src = 'lib/tf.min.js';
    s.onload = async () => { await window.tf.setBackend('cpu'); await window.tf.ready(); resolve(); };
    s.onerror = () => reject(new Error('TensorFlow.js did not load'));
    document.head.append(s);
  });
}
let timer;
function schedule() { clearTimeout(timer); timer = setTimeout(rebuild, 120); }
async function rebuild() {
  const mine = ++token;
  model?.dispose(); model = null; problem = ''; setRunning(false);
  series = { counts: [], mixed: [], spread: [] };
  const gaps = missing();
  if (gaps.length) { status(Object.keys(cfg()).length ? 'Still to decide: ' + gaps.join(', ') + '.' : 'Drag blocks onto the slots, or open an exemplar.', true); paint(); return; }
  try {
    if ((cfg().rule || []).some((r) => r.element === 'a small model chooses')) await ensureTf();
    if (mine !== token) return;
    model = runModel(runnable());
    record();
    status('Ready. Press Play, or Step.');
  } catch (e) { problem = e.message.replace(/^runModel: /, ''); status('This combination cannot run: ' + problem, true); }
  paint();
}
function record() {
  const m = model.metrics();
  series.counts.push(m.counts); series.mixed.push(m.mixed); series.spread.push(m.spread);
  for (const k of ['counts', 'mixed', 'spread']) if (series[k].length > 600) series[k].shift();
}
function status(text, warn) { const s = $('status'); s.textContent = text; s.classList.toggle('warn', !!warn); }
async function stepOnce() {
  if (!model || busy || model.ended) return;
  busy = true;
  try { await model.step(); record(); } catch (e) { problem = e.message; status('The run stopped: ' + e.message, true); setRunning(false); }
  busy = false; paint();
  if (model.ended) { setRunning(false); status('Ended after ' + model.metrics().step + ' steps.'); }
}
function setRunning(on) { running = on; $('play').textContent = on ? 'Pause' : 'Play'; }
function loop(now) {
  if (running && now - (loop.last || 0) > 50) { loop.last = now; stepOnce(); }
  requestAnimationFrame(loop);
}
function sizeCanvas(c) {
  const r = c.getBoundingClientRect(), d = devicePixelRatio || 1;
  if (c.width !== Math.round(r.width * d) || c.height !== Math.round(r.height * d)) { c.width = Math.round(r.width * d); c.height = Math.round(r.height * d); }
  c.getContext('2d').setTransform(d, 0, 0, d, 0, 0);
  return [r.width, r.height];
}
function paint() {
  const [W, H] = sizeCanvas(stage);
  if (model && wants('the picture')) drawPicture(sctx, W, H, model.state(), { ...INK, byOpinion: (cfg().rule || []).some((r) => r.element === 'meet halfway') });
  else {
    sctx.clearRect(0, 0, W, H); sctx.fillStyle = INK.ink; sctx.font = '15px Schibsted Grotesk, sans-serif';
    sctx.fillText(model ? 'The picture is not chosen. Drop “the picture” on watching to see it.' : problem ? 'This combination cannot run yet.' : 'The model will run here.', 18, 32);
  }
  charts();
  if (model && !problem) {
    const m = model.metrics(), bits = ['step ' + m.step, m.population + ' agents'];
    if (wants('how mixed the neighbourhoods are')) bits.push('like neighbours ' + Math.round(m.mixed * 100) + '%');
    if (wants('how far opinions are spread')) bits.push('opinions spread ' + m.spread.toFixed(2));
    if (!model.ended && ($('status').classList.contains('warn') === false)) status(bits.join(' · '));
  }
}
function charts() {
  const root = $('charts'); const wanted = [];
  if (wants('a count of each kind over time')) wanted.push('counts');
  if (wants('how mixed the neighbourhoods are')) wanted.push('mixed');
  if (wants('how far opinions are spread')) wanted.push('spread');
  if (root.dataset.shown !== wanted.join()) {
    root.replaceChildren(); root.dataset.shown = wanted.join();
    const titles = { counts: 'how many of each kind', mixed: 'how mixed the neighbourhoods are (share of like neighbours)', spread: 'how far opinions are spread (highest minus lowest)' };
    for (const w of wanted) { const f = el('figure'); f.append(el('figcaption', null, titles[w])); const cv = el('canvas'); cv.dataset.chart = w; f.append(cv); if (w === 'counts') { const lg = el('div', 'legend'); lg.dataset.legend = '1'; f.append(lg); } root.append(f); }
    if (!wanted.length) root.append(el('p', 'quiet', 'Charts you choose under watching appear here.'));
  }
  const names = kindsOf().map((k) => k.name);
  for (const cv of root.querySelectorAll('canvas')) {
    const [W, H] = sizeCanvas(cv), w = cv.dataset.chart, ctx = cv.getContext('2d');
    if (!series) continue;
    if (w === 'counts') drawLines(ctx, W, H, names.map((n, i) => ({ colour: KIND_COLOURS[i], values: series.counts.map((c) => c[n] ?? 0) })), INK);
    else drawLines(ctx, W, H, [{ colour: KIND_COLOURS[0], values: series[w] }], { ...INK, min: 0, max: 1 });
  }
  const lg = root.querySelector('[data-legend]');
  if (lg && lg.dataset.names !== names.join()) { lg.dataset.names = names.join(); lg.replaceChildren(...names.map((n, i) => { const s = el('span'); s.style.setProperty('--c', KIND_COLOURS[i]); s.textContent = n; return s; })); }
}

// ---------- keying: situations from the student's own model, keyed by pressing buttons, nothing typed ----------
// The keys live in the small model's rule (keys, and once trained, weights), so Save file and Open file carry them.
let check = null, checking = false, trainToken = 0, trainedCount = 0, queue = [], skipped = new Set(), shown = 0, sheetSeed = 1;
const sig = (keys) => JSON.stringify(keys.map((k) => [k.id, k.key]));
const keysNow = () => latestKeys(smallRule()?.keys);
const fresh = () => check && check.sig === sig(keysNow());   // the check was made on exactly these keys
function setSmall(next) { const rules = cfg().rule; rules[rules.findIndex((r) => r.element === 'a small model chooses')] = next; }
function resetKeying() {
  check = null; checking = false; ++trainToken; trainedCount = 0; queue = []; skipped = new Set(); shown = 0; sheetSeed = 1;
  const r = smallRule();
  if (r && passes(r)) { const keys = latestKeys(r.keys); check = { sig: sig(keys), scores: r.measured, counts: keyCounts(keys), gate: decide(keyCounts(keys), r.measured) }; trainedCount = keys.length; }
  else if (r && keysNow().length >= GATE.minKeys) retrain();
}
// Keys changed: save them, and train again after every few new keys, or at once when a key was changed or deleted.
function keysChanged(edited) {
  keep(); numbers(); showModel(); refreshSheet();
  if (edited || keysNow().length - trainedCount >= 5) retrain();
}
async function retrain() {
  const mine = ++trainToken, before = smallRule()?.trainedOn;
  if (!smallRule()) return;
  const keys = keysNow(); trainedCount = keys.length; checking = true; numbers(); refreshSheet();
  try {
    await ensureTf();
    const result = await trainAndCheck(keys, lib);
    if (mine !== trainToken) return;
    check = { ...result, sig: sig(keys) };
    setSmall(applyResult(smallRule(), result));
    keep();
    if (smallRule().trainedOn !== before) schedule();   // trained, untrained or retrained: the run starts again with the model it now has
  } catch (e) { if (mine === trainToken) toast('Training stopped: ' + e.message); }
  if (mine === trainToken) { checking = false; numbers(); showModel(); refreshSheet(); }
}
const pc = (v) => Math.round(v * 100) + '%';
// How far the keys have got, in plain words: the counts, and (once checked) agreement against the two baselines.
function progress() {
  const keys = keysNow(), counts = keyCounts(keys), now = fresh() ? check.scores : null, gate = decide(counts, now);
  const box = el('div', 'progress');
  box.append(el('p', 'count', keys.length + (keys.length === 1 ? ' key' : ' keys') + (gate.moreKeys ? ', ' + gate.moreKeys + ' more needed.' : '.') + ' At least ' + GATE.minKeys + ' are needed, and at least ' + GATE.minPerAction + ' for each move.'));
  const acts = el('div', 'acts');
  ACTIONS.forEach((a, i) => acts.append(el('span', 'act' + (gate.needPerAction[i] ? '' : ' done'), a + ' ' + counts.perAction[i] + (gate.needPerAction[i] ? ' of ' + GATE.minPerAction : ''))));
  acts.append(el('span', 'act none', 'none ' + counts.none));
  box.append(acts);
  if (now) {
    const bars = el('div', 'bars');
    for (const [label, v, cls] of [['Your small model', now.trained, 'mine'], ['Commonest key', now.majority, 'base'], ['Untrained', now.untrained, 'base']]) {
      const b = el('div', 'bar ' + cls), track = el('span', 'track'), fill = el('i'); fill.style.width = v * 100 + '%'; track.append(fill);
      b.append(el('span', null, label), track, el('b', null, pc(v))); bars.append(b);
    }
    box.append(bars, el('p', 'quiet', 'How often each agrees with keys it was not trained on; “commonest key” always gives the key you gave most (' + now.folds + ' rounds, each time keeping a fifth of your keys out). Yours must be at least ' + Math.round(GATE.overMajority * 100) + ' points above both of the others.'));
    if (now.named) box.append(el('p', 'quiet', 'On the ' + now.named.keys + ' keys that are moves: your small model ' + pc(now.named.trained) + ', always giving the commonest move ' + pc(now.named.majority) + '. It must be ' + Math.round(GATE.overMajority * 100) + ' points above there too, because a model could otherwise pass by getting the easy nones right and guessing the rest.'));
    if (now.nones) box.append(el('p', 'quiet', 'You keyed ' + now.nones.keys + (now.nones.keys === 1 ? ' situation' : ' situations') + ' as “none”, and your small model said “none” for ' + Math.round(now.nones.right * now.nones.keys) + ' of them. ' + (now.nones.keys < GATE.minPerAction ? 'At least ' + GATE.minPerAction + ' are needed to check this.' : 'It needs at least half, or it will move agents that should stay where they are.')));
  }
  const verdict = el('p', 'verdict');
  if (checking) verdict.textContent = 'Checking against keys held out of training…';
  else if (gate.passed && (now.named === undefined || (now.nones === undefined && counts.none >= GATE.minPerAction))) verdict.textContent = 'Passed an earlier check, which sometimes let a guessing model through. It can still be exported. Press Check now to check it by the present one.';
  else if (gate.passed) { verdict.classList.add('ok'); verdict.textContent = 'Passed. The small model agrees with your keys far more than chance, so this model can be exported.'; }
  else if (!gate.enoughKeys || !gate.enoughPerAction) verdict.textContent = 'Not yet. Key ' + (gate.moreKeys ? gate.moreKeys + ' more situations' : 'the moves that are short') + ', and use every move.';
  else if (now && gate.overMajority && gate.overUntrained && gate.overNamed) verdict.textContent = 'Not yet. It missed most of the situations you keyed as “none”, so it would move those agents. Key more situations as “none”, of the different kinds it will meet.';
  else if (now) verdict.textContent = 'Not yet. The small model does not agree with your keys enough above ' + (gate.overMajority && gate.overUntrained ? 'the commonest move' : 'the others') + '. Key more situations, and give similar situations the same key.';
  else verdict.textContent = 'Enough keys. The check runs after every five new keys, or press Check now.';
  if (!gate.passed) verdict.classList.add('no');
  box.append(verdict);
  return box;
}
// The part of the right pane that belongs to the small model.
function keyer() {
  const box = el('div', 'keyer');
  box.append(el('p', 'quiet', 'This small model learns only from your keys: situations taken from your own model, each keyed with the move you think it should make. Until it has been trained it cannot be exported.'), progress());
  const bar = el('div', 'keybar');
  bar.append(button('Key situations', 'btn go', showKeying), button('My keys (' + keysNow().length + ')', 'btn', showKeys));
  if (keysNow().length >= GATE.minKeys) bar.append(button('Check now', 'btn', retrain));
  if (passes(smallRule())) bar.append(button('Compare runs', 'btn', showCompare));
  box.append(bar);
  return box;
}
function addKey(item, key) {
  const rule = smallRule(), old = keysNow(), edited = old.some((k) => k.id === item.id);
  setSmall(withKeys(rule, [...old, { id: item.id, features: item.features, key, text: item.text }]));
  keysChanged(edited);
}
function changeKey(id, key) { setSmall(withKeys(smallRule(), [...keysNow(), { ...keysNow().find((k) => k.id === id), key }])); keysChanged(true); }
function deleteKey(id) { setSmall(withKeys(smallRule(), keysNow().filter((k) => k.id !== id))); keysChanged(true); }

// The sheet: one situation at a time, blind and numbered, with a button for each move, none, and skip.
async function nextItem() {
  for (let tries = 0; tries < 6; tries++) {
    const keyed = new Set(keysNow().map((k) => k.id));
    queue = queue.filter((i) => !keyed.has(i.id) && !skipped.has(i.id));
    if (queue.length) return queue[0];
    await ensureTf(); setRunning(false);
    queue = await sheetItems(runnable(), lib, { seed: sheetSeed++ });
    schedule();   // taking situations restarted the library's seeded randomness; the shown run starts again
  }
  return null;
}
async function showKeying() {
  if (missing().length) return toast('Finish the model first. Still to decide: ' + missing().join(', ') + '.');
  dialog((box) => {
    box.classList.add('key');
    box.append(el('h2', null, 'Key situations'), el('p', null, 'Press the move this agent of your model should make. Keys 1 to 4 press the moves, 0 presses none, S skips.'));
    const why = el('details', 'why'); why.append(el('summary', null, 'What is this?'), el('p', null, 'Each situation is one agent of your own model, as the small model reads it: where it is, its opinion, and how many neighbours are like it. The small model learns from your keys and from nothing else, and no model’s answer is shown here. Nothing is typed.'));
    box.append(why);
    const sheet = el('div', 'sheet'); sheet.id = 'sheet'; box.append(sheet);
    const prog = el('div'); prog.id = 'sheetProgress'; box.append(prog);
  });
  await showItem();
  refreshSheet();
}
async function showItem() {
  const sheet = $('sheet'); if (!sheet) return;
  sheet.replaceChildren(el('p', 'quiet', 'Taking situations from your model…'));
  let item = null;
  try { item = await nextItem(); } catch (e) { sheet.replaceChildren(el('p', 'warnnote', 'The situations could not be taken: ' + e.message)); return; }
  if (!$('sheet')) return;
  if (!item) return sheet.replaceChildren(el('p', 'quiet', 'No new situations came from this model. Change a number and try again.'));
  shown++;
  const facts = el('ul', 'facts');
  for (const f of item.text.split(', ')) {
    const [label, value] = f === 'no neighbours' ? ['neighbours', 'none'] : /^\d+ of \d+ /.test(f) ? [f.replace(/^\d+ of \d+ /, ''), f.match(/^\d+ of \d+/)[0]] : [f.split(' ')[0], f.slice(f.indexOf(' ') + 1)];
    const li = el('li'); li.append(el('span', null, label), ' ', el('b', null, value)); facts.append(li);
  }
  const moves = el('div', 'moves');
  const press = (label, key, hint, cls) => { const b = button('', 'btn ' + (cls || ''), async () => { key === 's' ? skipped.add(item.id) : addKey(item, key); await showItem(); refreshSheet(); }); b.append(el('b', null, label), el('small', null, hint)); return b; };
  ACTIONS.forEach((a, i) => moves.append(press(a, i + 1, String(i + 1))));
  moves.append(press('none', 0, '0'), press('skip', 's', 'S', 'q'));
  sheet.replaceChildren(el('h3', null, 'Situation ' + shown + ' · ' + keysNow().length + ' of ' + GATE.minKeys + ' keys'), facts, el('p', 'quiet', 'Up, down, left and right are the moves on the picture.'), moves);
}
function refreshSheet() {
  const p = $('sheetProgress'); if (p) p.replaceChildren(progress());
  const list = $('keyList'); if (list) fillKeys(list);
}
function fillKeys(list) {
  list.replaceChildren();
  const keys = keysNow();
  if (!keys.length) list.append(el('p', 'quiet', 'No keys yet.'));
  keys.forEach((k, i) => {
    const r = el('div', 'keyrow'); const s = el('select'); s.setAttribute('aria-label', 'key ' + (i + 1));
    [...ACTIONS.map((a, n) => [n + 1, a]), [0, 'none']].forEach(([v, text]) => { const o = el('option', null, text); o.value = v; s.append(o); });
    s.value = k.key; s.onchange = () => changeKey(k.id, Number(s.value));
    let asked = false; const del = button('Delete', 'btn q', () => { if (!asked) { asked = true; del.textContent = 'Really delete?'; return; } deleteKey(k.id); });
    r.append(el('span', 'n', String(i + 1)), el('span', 't', k.text || k.features.map((v) => v.toFixed(2)).join(', ')), s, del); list.append(r);
  });
}
function showKeys() {
  dialog((box) => {
    box.append(el('h2', null, 'My keys'), el('p', null, 'Every key you have given, newest last. Change a key with its menu, or delete it. The small model is trained again afterwards, and nothing can be exported until it passes again.'));
    const list = el('div', 'keylist'); list.id = 'keyList'; box.append(list); fillKeys(list);
    const prog = el('div'); prog.id = 'sheetProgress'; box.append(prog); refreshSheet();
  });
}

// ---------- the difference a person can see: the same model, untrained and trained, side by side ----------
async function showCompare() {
  if (!passes(smallRule())) return toast(UNTRAINED);
  setRunning(false);
  dialog((box) => {
    box.classList.add('compare');
    box.append(el('h2', null, 'Untrained and trained'), el('p', null, 'Your model run twice from the same starting point for 60 steps. The only difference is the small model: one never learned from your keys, one did.'));
    const wrap = el('div', 'pair'); wrap.id = 'pair'; wrap.append(el('p', 'quiet', 'Running both…')); box.append(wrap);
  });
  try {
    const { untrained, trained } = await compareRuns(runnable(), lib, 60);
    const wrap = $('pair'); if (!wrap) return;
    wrap.replaceChildren(); const pictures = el('div', 'pictures');
    const byOpinion = (cfg().rule || []).some((r) => r.element === 'meet halfway');
    for (const [name, id, r] of [['Not trained', 'compareUntrained', untrained], ['Trained on your keys', 'compareTrained', trained]]) {
      const f = el('figure'), cv = el('canvas'), metric = el('p', 'metric'); metric.id = id; metric.dataset.value = r.moved;
      metric.append(el('b', null, r.moved.toFixed(1)), ' agents moved in a step, on average'); f.append(el('figcaption', null, name), cv, metric); pictures.append(f);
      requestAnimationFrame(() => { const [W, H] = sizeCanvas(cv); drawPicture(cv.getContext('2d'), W, H, r.state, { ...INK, byOpinion }); });
    }
    const gap = Math.abs(trained.moved - untrained.moved);
    wrap.prepend(el('p', 'verdict ' + (gap >= 1 ? 'ok' : 'no'), gap >= 1 ? 'The two runs differ: with the same start, the trained model moves ' + trained.moved.toFixed(1) + ' agents a step and the untrained one ' + untrained.moved.toFixed(1) + '.' : 'On this measure the two runs barely differ.'));
    wrap.append(pictures);
  } catch (e) { const w = $('pair'); if (w) w.replaceChildren(el('p', 'warnnote', 'The runs could not be made: ' + e.message)); }
  schedule();
}

// ---------- changes ----------
function changed() { keep(); redraw(); schedule(); }
function redraw() { slots(); numbers(); showModel(); $('title').textContent = modelName(); }
function load(config, id) {
  doc = { id: id || blank().id, config: upgrade(config), at: '' };
  resetKeying();
  redraw(); keep(); rebuild();
}
// Anything saved earlier, or from a file, is kept to the sections and elements the syntax has; nothing is refused for age.
function upgrade(c) {
  const out = {};
  for (const t of TYPES) {
    const v = c[t.name]; if (v === undefined) continue;
    const ok = (x) => x && t.elements.some((e) => e.name === x.element);
    if (t.name === 'rule' || t.name === 'watching') { const l = (Array.isArray(v) ? v : []).filter(ok); if (l.length) out[t.name] = l; }
    else if (t.name === 'moving') { const m = {}; for (const [k, x] of Object.entries(v || {})) if (ok(x)) m[k] = x; if (Object.keys(m).length) out.moving = m; }
    else if (ok(v)) out[t.name] = v;
  }
  if (out['kinds of agent'] && !Array.isArray(out['kinds of agent'].kinds)) delete out['kinds of agent'];
  if (out['kinds of agent']) out['kinds of agent'].kinds = out['kinds of agent'].kinds.map((k, i) => ({ ...KIND_DEFAULT(k.name || KIND_NAMES[i], 100), ...k }));
  return out;
}

// ---------- saving and opening ----------
function save(text, name, type) { const a = el('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }
const jsonText = () => JSON.stringify(runnable(), null, 2) + '\n';
const yamlText = () => window.jsyaml.dump(runnable(), { lineWidth: 100, noRefs: true });
function spec() {
  const c = runnable(), L = ['# ' + c.name, '', 'A model made in taali. Its blocks, and the numbers set on them:', ''];
  for (const t of TYPES) {
    const v = c[t.name]; if (!v) continue;
    const show = (x) => '**' + (x.element ?? '') + '**' + Object.entries(x).filter(([k]) => k !== 'element').map(([k, y]) => ' ' + k + ' ' + JSON.stringify(y)).join(',');
    L.push('- **' + t.name + '** (' + t.need + '): ' + (t.name === 'rule' || t.name === 'watching' ? v.map(show).join('; ') : t.name === 'moving' ? Object.entries(v).map(([k, x]) => k + ' ' + show(x)).join('; ') : t.name === 'kinds of agent' ? v.element + ': ' + v.kinds.map((k) => k.name + ' ' + k.count + ' (opinion ' + k.opinion.join(' to ') + ', energy ' + k.energy.join(' to ') + ')').join('; ') : show(v)));
  }
  const gaps = missing(); if (gaps.length) L.push('', 'Still to decide: ' + gaps.join(', ') + '.');
  return L.join('\n') + '\n';
}
async function openText(text) {
  const t = text.trim();
  const c = t.startsWith('{') ? JSON.parse(t) : window.jsyaml.load(t);
  if (!c || typeof c !== 'object' || !c.space || !c['kinds of agent']) throw new Error('not a model');
  load(c); toast('Opened ' + modelName());
}

// ---------- the web page and model.js ----------
// A group's name may hold anything, a closing script tag included: inside the page's script it is written so that it stays a name.
const inScript = (code) => code.replace(/<(?=\/script|!--)/gi, '<\\');
const fetchText = async (url) => (await fetch(url)).text();
function inlineLibrary(text) {
  let body = text.replace(/^(\/\/.*\n)+/, '').replace(/\/\/# sourceMappingURL=.*$/m, '');
  body = body.replace(/import \* as (\w+) from "@tensorflow\/tfjs";/, 'const $1 = window.tf || {};');
  const m = body.match(/export \{([\s\S]*?)\};?\s*$/);
  const list = m[1].split(',').map((p) => p.trim()).filter(Boolean).map((p) => { const [a, b] = p.split(/\s+as\s+/); return b ? b + ': ' + a : a; });
  return 'const AgentJS = (() => {\n' + body.slice(0, m.index) + '\nreturn { ' + list.join(', ') + ' };\n})();';
}
async function webPage() {
  const c = runnable(), small = (c.rule || []).some((r) => r.element === 'a small model chooses');
  const lib = inlineLibrary(await fetchText('lib/agentjs.es.js')), tfText = small ? await fetchText('lib/tf.min.js') : '';
  const watch = { picture: wants('the picture'), counts: wants('a count of each kind over time'), mixed: wants('how mixed the neighbourhoods are'), spread: wants('how far opinions are spread') };
  const byOpinion = (c.rule || []).some((r) => r.element === 'meet halfway');
  const names = c['kinds of agent'].kinds.map((k) => k.name);
  const html = String.raw`<!doctype html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${c.name}</title>
<style>
body{margin:0;padding:16px;background:#f3f2ef;color:#1d1b24;font:15px/1.4 "Helvetica Neue",Arial,sans-serif}
main{max-width:760px;margin:0 auto}h1{font-size:22px;margin:0 0 4px}p{margin:0 0 10px;color:#4a4753}
canvas{display:block;width:100%;background:#fbfaf8;border:1px solid #7b7784;border-radius:6px}#stage{aspect-ratio:3/2}
.chart{height:150px;margin-top:8px}.bar{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}button{font:inherit;padding:7px 14px;border:1px solid #7b7784;border-radius:6px;background:#fbfaf8;color:#1d1b24;cursor:pointer}
button:hover{background:#e9e7e2}#status{font-family:Menlo,Consolas,monospace;font-size:13px;color:#4a4753}.key span{margin-right:12px}.key span:before{content:"";display:inline-block;width:10px;height:10px;margin-right:4px;background:var(--c)}
</style></head><body><main>
<h1>${c.name}</h1><p>An agent-based model. Press Play to run it. It runs in this page alone, offline; the code is below the pictures, in the page's source, with notes saying what each part is.</p>
<canvas id="stage"></canvas>
<div class="bar"><button id="play">Play</button><button id="stepBtn">Step</button><button id="reset">Reset</button></div>
<div id="status">ready</div>
<div id="charts"></div>
</main>
${small ? '<script>\n' + tfText.replace(/<\/script/g, '<\\/script') + '\n</script>\n' : ''}<script type="module">
${small ? "await window.tf.setBackend('cpu'); await window.tf.ready();   // the same backend taali ran it on\n" : ''}${lib.replace(/<\/script/g, '<\\/script')}

${inScript(generateCode(c, 'page'))}
// ---- THE PICTURE AND THE LOOP: not part of the model; they only read it ----
// WATCHING: drawing the picture and the charts you chose. These two functions are the same ones taali uses.
const drawPicture = ${drawPicture.toString()};
const drawLines = ${drawLines.toString()};
const OPTIONS = { colours: ${JSON.stringify(KIND_COLOURS)}, byOpinion: ${byOpinion}, ink: '#1d1b24', line: '#7b7784', faint: '#c9c6cf' };
const WATCH = ${JSON.stringify(watch)};
const NAMES = ${inScript(JSON.stringify(names))};
const stage = document.getElementById('stage'), ctx = stage.getContext('2d');
let running = false, busy = false;
const series = { counts: [], mixed: [], spread: [] };
const chartBox = document.getElementById('charts');
const titles = { counts: 'how many of each kind', mixed: 'how mixed the neighbourhoods are', spread: 'how far opinions are spread' };
const charts = Object.keys(titles).filter((k) => WATCH[k]).map((k) => {
  const title = document.createElement('p'); title.textContent = titles[k]; const cv = document.createElement('canvas'); cv.className = 'chart';
  chartBox.append(title, cv); return { k, cv };
});
if (WATCH.counts) { const key = document.createElement('div'); key.className = 'key'; NAMES.forEach((n, i) => { const s = document.createElement('span'); s.style.setProperty('--c', OPTIONS.colours[i]); s.textContent = n; key.append(s); }); chartBox.append(key); }
function fit(c) { const r = c.getBoundingClientRect(), d = devicePixelRatio || 1; c.width = Math.round(r.width * d); c.height = Math.round(r.height * d); const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return [r.width, r.height]; }
function record() { const m = model.metrics(); series.counts.push(m.counts); series.mixed.push(m.mixed); series.spread.push(m.spread); }
function show() {
  const [W, H] = fit(stage);
  if (WATCH.picture) drawPicture(ctx, W, H, model.state(), OPTIONS);
  for (const { k, cv } of charts) {
    const [w, h] = fit(cv), g = cv.getContext('2d');
    if (k === 'counts') drawLines(g, w, h, NAMES.map((n, i) => ({ colour: OPTIONS.colours[i], values: series.counts.map((c) => c[n] ?? 0) })), OPTIONS);
    else drawLines(g, w, h, [{ colour: OPTIONS.colours[0], values: series[k] }], { ...OPTIONS, min: 0, max: 1 });
  }
  const m = model.metrics();
  document.getElementById('status').textContent = m.ended ? 'ended after ' + m.step + ' steps' : 'step ' + m.step + ' · ' + m.population + ' agents';
}
async function once() { if (busy || model.metrics().ended) return; busy = true; await model.step(); record(); busy = false; show(); if (model.metrics().ended) set(false); }
function set(on) { running = on; document.getElementById('play').textContent = on ? 'Pause' : 'Play'; }
document.getElementById('play').onclick = () => set(!running);
document.getElementById('stepBtn').onclick = once;
document.getElementById('reset').onclick = () => { set(false); model.reset(); series.counts.length = series.mixed.length = series.spread.length = 0; record(); show(); };
let last = 0;
(function frame(now) { if (running && now - last > 50) { last = now; once(); } requestAnimationFrame(frame); })(0);
record(); show();
addEventListener('resize', show);
</script></body></html>
`;
  return html;
}

// ---------- dialogs ----------
function dialog(fill) { $('toast').hidden = true; const box = $('box'); box.className = 'box'; box.replaceChildren(button('Close', 'btn q close', close)); fill(box); $('veil').hidden = false; }
function close() { $('veil').hidden = true; }
const openExemplar = (x) => load(copy(x.config));
function showExemplars() {
  dialog((box) => {
    box.append(el('h2', null, 'Exemplars'), el('p', null, 'Five models, each from an example on the AgentJS site, put together from blocks. Open one to see its blocks in place; every one runs, and every one can be changed.'));
    for (const x of EXEMPLARS) {
      const r = el('div', 'row'), t = el('span', 't');
      t.append(el('b', null, x.name), el('div', 'd', x.note), el('div', 'd src', 'From the ' + x.from + '. Address: #' + x.slug));
      r.append(t, button('Open', 'btn', () => { location.hash = x.slug; openExemplar(x); close(); })); box.append(r);
    }
  });
}
function showMine() {
  dialog((box) => {
    box.append(el('h2', null, 'My models'), el('p', null, 'Kept in this browser only. Save a file to keep one anywhere else.'));
    const all = read();
    if (!all.length) box.append(el('p', 'quiet', 'Nothing kept yet. A model is kept as soon as you place a block.'));
    for (const d of all) {
      const r = el('div', 'row'), t = el('span', 't'); const saved = doc.id; doc.id = d.id; const prev = doc.config; doc.config = d.config; const n = modelName(); doc.config = prev; doc.id = saved;
      t.append(el('b', null, n), el('div', 'd', Object.keys(d.config).length + ' of 11 slots used'));
      let asked = false;
      const del = button('Delete', 'btn q', () => { if (!asked) { asked = true; del.textContent = 'Really delete?'; return; } write(read().filter((x) => x.id !== d.id)); showMine(); });
      r.append(t, button('Open', 'btn', () => { load(copy(d.config), d.id); close(); }), del); box.append(r);
    }
  });
}
const DRAW = {
  drag: '<svg viewBox="0 0 220 90" aria-hidden="true"><rect x="8" y="14" width="80" height="26" rx="5" class="a"/><rect x="132" y="48" width="80" height="30" rx="5" class="slotd"/><path d="M88 28C112 28 112 58 130 62" class="ar"/><path d="M122 58l9 4-6 8" class="ar"/></svg>',
  num: '<svg viewBox="0 0 220 90" aria-hidden="true"><line x1="20" y1="30" x2="200" y2="30" class="rail"/><circle cx="120" cy="30" r="8" class="a"/><line x1="20" y1="62" x2="200" y2="62" class="rail"/><circle cx="64" cy="62" r="8" class="b"/></svg>',
  play: '<svg viewBox="0 0 220 90" aria-hidden="true"><rect x="10" y="10" width="110" height="70" rx="6" class="pane"/><circle cx="40" cy="30" r="5" class="a"/><circle cx="70" cy="52" r="5" class="b"/><circle cx="92" cy="28" r="5" class="a"/><path d="M150 30l30 15-30 15z" class="a"/></svg>',
  watch: '<svg viewBox="0 0 220 90" aria-hidden="true"><polyline points="14,70 50,60 90,48 130,36 170,28 206,24" class="la"/><polyline points="14,22 50,30 90,44 130,54 170,62 206,66" class="lb"/><line x1="14" y1="78" x2="206" y2="78" class="rail"/></svg>',
  save: '<svg viewBox="0 0 220 90" aria-hidden="true"><rect x="20" y="14" width="64" height="62" rx="5" class="pane"/><text x="52" y="52" text-anchor="middle" class="t">yaml</text><rect x="136" y="14" width="64" height="62" rx="5" class="pane"/><text x="168" y="52" text-anchor="middle" class="t">code</text></svg>',
};
function showHow() {
  dialog((box) => {
    box.classList.add('how');
    box.append(el('h2', null, 'How taali works'));
    const steps = el('ol', 'steps');
    [[DRAW.drag, 'Drag a block from the left onto its slot in the middle. Blocks are placed only by dragging; a click or a double click places nothing. A block dropped on the wrong slot is turned away, and the message says where it belongs. A cross on a slot takes the block out.'],
     [DRAW.num, 'Set the numbers with the sliders on the right: how many agents, how far they see, how fast a rumour spreads. Nothing is typed anywhere: every number is a slider and every choice is a block.'],
     [DRAW.play, 'A model runs once every essential slot is decided. The page says which are still missing. Then Play runs it step by step, Step runs one step, and Reset starts again. Moving a slider starts the run again.'],
     [DRAW.watch, 'The watching blocks you chose draw the picture and the charts. Look for what appears that no single agent was told to make.'],
     [DRAW.save, 'The model is written beside the blocks as YAML, JSON and plain AgentJS code, with notes in plain words. Save the file to open it again, or save a web page that runs offline on its own, or the code as model.js. None of it needs taali.']]
      .forEach(([svg, t], i) => { const li = el('li'); li.innerHTML = svg; li.append(el('span', 'n', String(i + 1).padStart(2, '0')), el('p', null, t)); steps.append(li); });
    box.append(steps);
    box.append(el('p', null, 'A rule of “a small model chooses” starts untrained, and its answers mean nothing. Under its numbers, “Key situations” shows you situations taken from your own model, one at a time. You press the move you think each should make (up, down, left, right or none), and the small model is trained on your keys alone, in this page. A model with a small model in it can be saved as a web page or as code only once you have keyed at least ' + GATE.minKeys + ' situations, at least ' + GATE.minPerAction + ' for each move, and the small model agrees with keys it was not trained on clearly more than chance. “Compare runs” then shows the same model with and without what it learned. Change a key and it is trained again.'));
    box.append(el('p', null, 'Models stay in this browser; nothing is sent anywhere, and nothing is counted. The models run with AgentJS __AGENTJS__.'));
  });
}
// Help: a contents list and every part of taali, its text in help.js. A contents link scrolls the dialog to its part, without
// touching the address (an exemplar's address is #slug).
function showHelp() {
  const secs = helpSections({ TYPES, DRAWINGS, DRAW, PARAMS, MOVE_PARAMS, GATE, ACTIONS, FOLDS, EXEMPLARS, AGENTJS: '__AGENTJS__' });
  const go = (id) => (e) => { e.preventDefault(); const s = $(id); s.scrollIntoView({ block: 'start' }); s.focus({ preventScroll: true }); };
  dialog((box) => {
    box.classList.add('helpdoc');
    const nav = el('nav', 'hnav'); nav.id = 'help-contents'; nav.setAttribute('aria-label', 'Help contents'); nav.tabIndex = -1;
    const ol = el('ol');
    for (const s of secs) { const a = el('a', null, s.title); a.href = '#help-' + s.id; a.onclick = go('help-' + s.id); const li = el('li'); li.append(a); ol.append(li); }
    nav.append(el('h3', null, 'Contents'), ol);
    const body = el('div', 'hbody');
    secs.forEach((s, i) => {
      const sec = el('section', 'hsec'); sec.id = 'help-' + s.id; sec.tabIndex = -1;
      const h = el('h3'); h.append(el('span', 'n', String(i + 1).padStart(2, '0')), s.title);
      const d = el('div', 'htext'); d.innerHTML = s.html;
      const up = el('a', 'hup', 'Back to contents'); up.href = '#help-contents'; up.onclick = go('help-contents');
      sec.append(h, d, up); body.append(sec);
    });
    box.append(el('h2', null, 'Help'), el('p', 'hlead', 'Everything taali does, part by part. Choose a part, or read on.'), nav, body);
  });
}
let toastTimer;
function toast(t) { const n = $('toast'); n.textContent = t; n.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { n.hidden = true; }, Math.max(3500, t.length * 55)); }

// ---------- wiring ----------
$('howBtn').onclick = showHow;
$('helpBtn').onclick = showHelp;
$('trayBtn').onclick = () => {   // the tray of blocks on a phone folds to its header and opens again
  const folded = $('blocksPane').classList.toggle('folded'); document.body.classList.toggle('tray-folded', folded);
  $('trayBtn').textContent = folded ? 'Show' : 'Hide'; $('trayBtn').setAttribute('aria-expanded', String(!folded));
};
$('exemplarsBtn').onclick = showExemplars;
$('mineBtn').onclick = showMine;
$('newBtn').onclick = () => { location.hash = ''; load({}); };
const need = () => { if (!Object.keys(cfg()).length) { toast('Place a block first.'); return false; } return true; };
$('saveBtn').onclick = () => { if (need()) { const t = jsonText(); save(t, fileName('.json', t), 'application/json'); } };
$('yamlBtn').onclick = () => { if (!need()) return; if (!window.jsyaml) return toast('YAML needs js-yaml, which did not load.'); const t = yamlText(); save(t, fileName('.yaml', t), 'text/yaml'); };
$('specBtn').onclick = () => { if (need()) { const t = spec(); save(t, fileName('.md', t), 'text/markdown'); } };
$('pageBtn').onclick = async () => {
  if (!need()) return;
  if (untrainedSmall()) return toast(UNTRAINED);
  if (missing().length) return toast('Finish the model first. Still to decide: ' + missing().join(', ') + '.');
  try { const t = await webPage(); save(t, fileName('.html', t), 'text/html'); } catch (e) { toast('The web page could not be made: ' + e.message); }
};
$('codeBtn').onclick = () => { if (!need()) return; if (untrainedSmall()) return toast(UNTRAINED); if (missing().length) return toast('Finish the model first. Still to decide: ' + missing().join(', ') + '.'); const t = generateCode(runnable(), 'module'); save(t, 'model.js', 'text/javascript'); };
$('openBtn').onclick = () => $('openFile').click();
$('openFile').onchange = async (e) => {
  try { await openText(await e.target.files[0].text()); } catch (err) { toast('That file is not a model saved from taali.'); }
  e.target.value = '';
};
for (const b of document.querySelectorAll('#tabs button')) b.onclick = () => { tab = b.dataset.tab; showModel(); };
$('play').onclick = () => { if (!model) return toast(problem ? 'This combination cannot run yet.' : 'Finish the model first.'); if (!running && model.ended) { model.reset(); series = { counts: [], mixed: [], spread: [] }; record(); } setRunning(!running); };
$('stepBtn').onclick = () => { if (!model) return toast(problem ? 'This combination cannot run yet.' : 'Finish the model first.'); setRunning(false); stepOnce(); };
$('reset').onclick = () => { if (!model) return rebuild(); setRunning(false); model.reset(); series = { counts: [], mixed: [], spread: [] }; record(); status('Ready. Press Play, or Step.'); paint(); };
$('veil').onclick = (e) => { if (e.target === $('veil')) close(); };
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') close();
  const open = !$('veil').hidden && $('sheet');
  const press = open && !e.ctrlKey && !e.metaKey && !e.altKey && [...$('sheet').querySelectorAll('.moves button')].find((b) => b.querySelector('small')?.textContent.toLowerCase() === e.key.toLowerCase());
  if (press) press.click();
});
addEventListener('resize', paint);
blocks();
requestAnimationFrame(loop);

// An exemplar's slug after # opens it with its blocks in place.
const fromHash = () => EXEMPLARS.find((x) => x.slug === location.hash.slice(1));
addEventListener('hashchange', () => { const x = fromHash(); if (x) openExemplar(x); });
const first = fromHash();
if (first) openExemplar(first);
else {
  const kept = read();
  if (kept[0]) load(copy(kept[0].config), kept[0].id); else redraw();
  if (!kept.length) { rebuild(); try { if (!localStorage.getItem('taali-seen')) { showHow(); localStorage.setItem('taali-seen', '1'); } } catch (e) { /* none */ } }
}
