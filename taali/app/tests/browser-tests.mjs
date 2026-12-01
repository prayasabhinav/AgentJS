// Browser checks, one headless Chrome at a time, driven over the DevTools protocol (ws is borrowed from the AgentJS clone).
// Usage: node browser-tests.mjs drag | help | helpdoc | drawings | exemplars | io | export | keying | saved | shots
// inject.js is added to each page before it loads and writes its findings into the title. Console errors and exceptions are
// also collected here, independently of the page. Memory in use is read first: Chrome waits while more than 60% is used.
import { createRequire } from 'node:module';
import { spawn, execSync } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
const require = createRequire(new URL('../../../package.json', import.meta.url));
const WebSocket = require('ws');
const HERE = path.dirname(fileURLToPath(import.meta.url));
const SITE = path.join(HERE, '..', 'site');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const SHOTS = path.join(os.homedir(), 'work', 'taali-shots');
const OUT = path.join(os.homedir(), 'work', 'taali-exports');
fs.mkdirSync(SHOTS, { recursive: true }); fs.mkdirSync(OUT, { recursive: true });
const INJECT = fs.readFileSync(path.join(HERE, 'inject.js'), 'utf8');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const SLUGS = ['walkers', 'grid', 'network', 'behaviour-tree', 'nsmnum'];

async function memoryOk() {
  for (let i = 0; i < 40; i++) {
    const free = Number(execSync('memory_pressure | tail -1').toString().match(/(\d+)%/)[1]);
    if (100 - free <= 60) return;
    await wait(10000);
  }
  throw new Error('memory stayed above 60%');
}
const server = http.createServer((req, res) => {
  const p = path.join(SITE, decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/\/$/, '/index.html'));
  if (!p.startsWith(SITE) || !fs.existsSync(p)) { res.writeHead(404); return res.end(); }
  const types = { '.js': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.json': 'application/json' };
  res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' }); res.end(fs.readFileSync(p));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}/index.html`;

// One Chrome, one page, then closed.
async function page(url, { width = 1600, height = 1000, mobile = false, inject = true } = {}, fn) {
  await memoryOk();
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'taali-chrome-'));
  const port = 9300 + Math.floor(Math.random() * 600);
  const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--no-sandbox', `--remote-debugging-port=${port}`, `--user-data-dir=${dir}`, '--window-size=' + width + ',' + height, 'about:blank'], { stdio: 'ignore' });
  try {
    let version;
    for (let i = 0; i < 50; i++) { try { version = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json(); break; } catch (e) { await wait(200); } }
    const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
    const ws = new WebSocket(target.webSocketDebuggerUrl); await new Promise((r) => ws.on('open', r));
    let id = 0; const pending = new Map(); const logs = [];
    ws.on('message', (m) => {
      const d = JSON.parse(m);
      if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); }
      else if (d.method === 'Runtime.exceptionThrown') logs.push('exception: ' + (d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text));
      else if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') logs.push('console.error: ' + d.params.args.map((a) => a.value ?? a.description).join(' '));
      else if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error') logs.push('log: ' + d.params.entry.text + ' ' + (d.params.entry.url || ''));
    });
    const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
    await send('Page.enable'); await send('Runtime.enable'); await send('Log.enable');
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: mobile ? 2 : 1, mobile });
    if (inject) await send('Page.addScriptToEvaluateOnNewDocument', { source: INJECT });
    await send('Page.navigate', { url });
    const evaluate = async (expr) => (await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result.result?.value;
    const finding = async (secs = 60) => {
      for (let i = 0; i < secs * 4; i++) { const t = await evaluate('document.title'); try { const o = JSON.parse(t); if (o && 'errors' in o && Object.keys(o).length > 1) return o; } catch (e) { /* not yet */ } await wait(250); }
      return { errors: ['timed out'] };
    };
    const shot = async (file) => { const r = await send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(file, Buffer.from(r.result.data, 'base64')); };
    return await fn({ evaluate, finding, shot, logs, send });
  } finally { chrome.kill(); await wait(500); try { execSync('pkill -f "remote-debugging-port=' + port + '"'); } catch (e) { /* gone */ } fs.rmSync(dir, { recursive: true, force: true }); }
}
const show = (name, o, logs) => console.log(name, JSON.stringify({ ...o, errors: [...(o.errors || []), ...logs] }));
const mode = process.argv[2];
if (mode === 'drag') await page(BASE + '?test=drag', {}, async (p) => show('drag', await p.finding(), p.logs));
if (mode === 'exemplars') for (const s of SLUGS) await page(`${BASE}?test=exemplar#${s}`, {}, async (p) => show(s, await p.finding(), p.logs));
if (mode === 'io') await page(BASE + '?test=io#grid', {}, async (p) => { const o = await p.finding(); show('io', o, p.logs); });
if (mode === 'export') for (const s of SLUGS.filter((x) => x !== 'nsmnum')) await page(`${BASE}?test=export#${s}`, {}, async (p) => {
  const o = await p.finding();
  for (const k of ['page', 'code']) fs.writeFileSync(path.join(OUT, k === 'page' ? `${s}.html` : `${s}.model.js`), await p.evaluate(`document.getElementById('out-${k}').value`));
  show(s, o, p.logs);
});
if (mode === 'keying') await page(`${BASE}?test=keying#nsmnum`, {}, async (p) => {
  const o = await p.finding(300);
  for (const [k, file] of [['page', 'nsmnum-trained.html'], ['code', 'nsmnum-trained.model.js'], ['json', 'nsmnum-trained.json']]) fs.writeFileSync(path.join(OUT, file), await p.evaluate(`document.getElementById('out-${k}')?.value || ''`));
  show('keying', o, p.logs);
});
if (mode === 'keyshots') for (const [q, name] of [['stop=9', 'sheet'], ['hold=1', 'compare'], ['panel=1', 'panel']]) for (const [w, h, tag, mobile] of [[1600, 1000, '1600x1000', false], [400, 860, '400x860', true]])
  await page(`${BASE}?test=keying&${q}#nsmnum`, { width: w, height: h, mobile }, async (p) => { const o = await p.finding(300); await wait(1200); await p.shot(path.join(SHOTS, `key-${name}-${tag}.png`)); show(`${name} ${tag}`, o, p.logs); });
if (mode === 'help') for (const [w, h, tag, mobile] of [[1600, 1000, '1600x1000', false], [400, 860, '400x860', true]])
  await page(BASE + '?test=help', { width: w, height: h, mobile }, async (p) => { const o = await p.finding(); await p.shot(path.join(SHOTS, `help-${tag}.png`)); show(`help ${tag}`, o, p.logs); });
if (mode === 'helpdoc') for (const [w, h, tag, mobile] of [[1600, 1000, '1600x1000', false], [390, 844, '390x844', true]]) {
  await page(BASE + '?test=helpdoc', { width: w, height: h, mobile }, async (p) => show(`helpdoc ${tag}`, await p.finding(), p.logs));
  for (const [q, name] of [['close=no&shot=top', 'top'], ['close=no', 'slots']]) await page(BASE + '?test=helpdoc&' + q, { width: w, height: h, mobile }, async (p) => { await p.finding(); await p.shot(path.join(SHOTS, `helpdoc-${name}-${tag}.png`)); });
}
if (mode === 'drawings') await page(BASE + '?test=drawings', { width: 1600, height: 2400 }, async (p) => { const o = await p.finding(); await p.shot(path.join(SHOTS, 'drawings-sheet.png')); show('drawings', o, p.logs); });
if (mode === 'saved') for (const s of (process.argv[3] ? [process.argv[3]] : SLUGS)) await page(pathToFileURL(path.join(OUT, `${s}.html`)).href + '?test=saved', {}, async (p) => show(s + ' (file://)', await p.finding(), p.logs));
if (mode === 'shots') for (const s of SLUGS) for (const [w, h, tag, mobile] of [[1600, 1000, '1600x1000', false], [400, 860, '400x860', true]]) {
  await page(`${BASE}?test=exemplar#${s}`, { width: w, height: h, mobile }, async (p) => { const o = await p.finding(); await p.shot(path.join(SHOTS, `${s}-${tag}.png`)); show(`${s} ${tag}`, { frames: o.frames, problem: o.problem }, p.logs); });
}
server.close(); process.exit(0);
