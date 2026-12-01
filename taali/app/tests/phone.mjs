// Phone test of taali over the Chrome DevTools Protocol: device size, touch, a phone's user agent and a slowed CPU.
// usage (Node 22 or later, for its WebSocket): node phone.mjs <url> <outdir> <iphone|android>, against a served copy of site/ or the live page.
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync, rmSync } from 'node:fs';
const [url, out, device] = process.argv.slice(2);
const DEV = {
  iphone: { w: 390, h: 844, dpr: 3, ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1' },
  android: { w: 412, h: 915, dpr: 2.625, ua: 'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36' },
}[device];
mkdirSync(out, { recursive: true });
const port = 9300 + Math.floor(Math.random() * 300), prof = `${out}/prof-${device}`;
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws, id = 0; const wait = new Map();
const send = (method, params = {}, sessionId) => new Promise((res, rej) => { const i = ++id; wait.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params, sessionId })); });
const report = {};
try {
  let ver; for (let k = 0; k < 50 && !ver; k++) { await sleep(200); try { ver = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json(); } catch {} }
  ws = new WebSocket(ver.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && wait.has(d.id)) { const w = wait.get(d.id); wait.delete(d.id); d.error ? w.rej(new Error(d.error.message)) : w.res(d.result); } };
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId: s } = await send('Target.attachToTarget', { targetId, flatten: true });
  const S = (m, p) => send(m, p, s);
  await S('Page.enable'); await S('Runtime.enable');
  await S('Emulation.setDeviceMetricsOverride', { width: DEV.w, height: DEV.h, deviceScaleFactor: DEV.dpr, mobile: true });
  await S('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  await S('Emulation.setUserAgentOverride', { userAgent: DEV.ua });
  await S('Emulation.setCPUThrottlingRate', { rate: 4 });
  const js = async (e) => { const r = await S('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); return r.exceptionDetails ? 'EXCEPTION: ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text).split('\n')[0] : r.result.value; };
  const shot = async (name) => { const r = await S('Page.captureScreenshot', { format: 'png' }); writeFileSync(`${out}/${device}-${name}.png`, Buffer.from(r.data, 'base64')); };
  const touch = (type, x, y) => S('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  const tap = async (x, y) => { await touch('touchStart', x, y); await sleep(60); await touch('touchEnd', x, y); await sleep(300); };
  const center = (sel) => js(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
  const chips = (slot) => js(`[...document.querySelectorAll('.slot[data-slot="${slot}"] .chip > span')].map((n) => n.textContent)`);
  const blockSel = (name) => `[...document.querySelectorAll('.blocks .block')].find((b) => b.dataset.name === ${JSON.stringify(name)})`;

  // 1. first visit: How it works opens; close it by a tap
  await S('Page.navigate', { url: url + (url.includes('?') ? '&' : '?') + 'fresh=' + Date.now() }); await sleep(3500);
  report.howOpens = await js(`!document.getElementById('veil').hidden`);
  await shot('1-first-visit');
  const c = await center('#box .close'); if (c) await tap(...c);
  report.howClosedByTap = await js(`document.getElementById('veil').hidden`);
  report.overflowX = await js(`document.documentElement.scrollWidth - innerWidth`);
  report.firstSlotY = await js(`Math.round(document.querySelector('.slot').getBoundingClientRect().top + scrollY)`);
  report.firstBlockY = await js(`Math.round(document.querySelector('.blocks .block').getBoundingClientRect().top + scrollY)`);
  report.blocksPane = await js(`(() => { const r = document.querySelector('.blocks').getBoundingClientRect(); return [getComputedStyle(document.querySelector('.blocks')).position, Math.round(r.top), Math.round(r.height)]; })()`);
  await shot('2-page');

  // 2. touch-drag blocks to their slots, each slot scrolled into view first, as a person would
  const drags = [['space', 'a grid of cells'], ['kinds of agent', 'two kinds'], ['noticing', 'the eight cells around'], ['rule', 'too few like me, so I move'], ['turns', 'one by one, in a new random order each step'], ['watching', 'the picture']];
  report.drags = {};
  for (const [slot, name] of drags) {
    await js(`document.querySelector('.slot[data-slot="${slot}"]').scrollIntoView({ block: 'center' })`); await sleep(300);
    await js(`${blockSel(name)}.scrollIntoView({ block: 'nearest' })`); await sleep(300);
    const from = await js(`(() => { const r = ${blockSel(name)}.getBoundingClientRect(); return [r.x + 30, r.y + 12]; })()`);
    const to = await center(`.slot[data-slot="${slot}"]`);
    report['at_' + slot] = await js(`[document.elementFromPoint(${from[0]}, ${from[1]})?.closest('.block')?.dataset.name || 'NOT A BLOCK', document.elementFromPoint(${to[0]}, ${to[1]})?.closest('[data-slot]')?.dataset.slot || 'NOT A SLOT', ${JSON.stringify(from.map(Math.round))}, ${JSON.stringify(to.map(Math.round))}]`);
    await touch('touchStart', ...from);
    for (let k = 1; k <= 12; k++) { await touch('touchMove', from[0] + (to[0] - from[0]) * k / 12, from[1] + (to[1] - from[1]) * k / 12); await sleep(30); }
    await touch('touchEnd', ...to); await sleep(500);
    report.drags[slot] = (await chips(slot)).includes(name) ? 'placed' : 'NOT PLACED' + (await js(`document.getElementById('toast').hidden ? '' : ' (' + document.getElementById('toast').textContent + ')'`));
  }
  // a moving block into each kind's own zone
  const zones = await js(`document.querySelectorAll('.zone[data-slot="moving"]').length`);
  for (let z = 0; z < zones; z++) {
    await js(`document.querySelectorAll('.zone[data-slot="moving"]')[${z}].scrollIntoView({ block: 'center' })`); await sleep(300);
    await js(`${blockSel('moves to an empty cell when unhappy')}.scrollIntoView({ block: 'nearest' })`); await sleep(300);
    const from = await js(`(() => { const r = ${blockSel('moves to an empty cell when unhappy')}.getBoundingClientRect(); return [r.x + 30, r.y + 12]; })()`);
    const to = await js(`(() => { const r = document.querySelectorAll('.zone[data-slot="moving"]')[${z}].getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    await touch('touchStart', ...from); for (let k = 1; k <= 12; k++) { await touch('touchMove', from[0] + (to[0] - from[0]) * k / 12, from[1] + (to[1] - from[1]) * k / 12); await sleep(30); } await touch('touchEnd', ...to); await sleep(500);
  }
  report.movingZones = await js(`[...document.querySelectorAll('.zone[data-slot="moving"]')].map((z) => z.dataset.kind + ': ' + (z.querySelector('.chip > span')?.textContent || 'EMPTY'))`);
  // a slot out of sight: the finger carries the block to the top of the screen, the page scrolls up, and the block drops on the slot
  await js(`scrollTo(0, document.documentElement.scrollHeight)`); await sleep(400);
  report.edgesSlotTopBefore = await js(`Math.round(document.querySelector('.slot[data-slot="edges"]').getBoundingClientRect().top)`);
  await js(`${blockSel('wrap round')}.scrollIntoView({ block: 'nearest' })`); await sleep(300);
  const wf = await js(`(() => { const r = ${blockSel('wrap round')}.getBoundingClientRect(); return [r.x + 30, r.y + 12]; })()`);
  await touch('touchStart', ...wf);
  for (let k = 1; k <= 10; k++) { await touch('touchMove', wf[0], wf[1] + (30 - wf[1]) * k / 10); await sleep(30); }
  let top; for (let k = 0; k < 200; k++) { top = await js(`document.querySelector('.slot[data-slot="edges"]').getBoundingClientRect().top`); if (top > 140) break; await sleep(50); }
  const er = await js(`(() => { const r = document.querySelector('.slot[data-slot="edges"]').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
  for (let k = 1; k <= 6; k++) { await touch('touchMove', wf[0] + (er[0] - wf[0]) * k / 6, 30 + (er[1] - 30) * k / 6); await sleep(30); }
  await touch('touchEnd', ...er); await sleep(500);
  report.scrolledDrag = (await chips('edges')).includes('wrap round') ? 'placed after the page scrolled up' : 'NOT PLACED (slot top ' + Math.round(top) + ')';
  await js(`document.querySelector('.slots').scrollIntoView()`); await sleep(300);
  await shot('3-slots-filled-by-touch');

  // 3. the ? on a block opens its drawing, by a tap, and places nothing
  const before = await js(`document.querySelectorAll('.slot .chip').length`);
  await js(`${blockSel('wanders')}.scrollIntoView({ block: 'nearest' })`); await sleep(300);
  const q = await js(`(() => { const r = ${blockSel('wanders')}.querySelector('.help').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, Math.round(r.width), Math.round(r.height)]; })()`);
  report.qButtonSizePx = [q[2], q[3]]; report.qAt = await js(`document.elementFromPoint(${q[0]}, ${q[1]})?.className`);
  await tap(q[0], q[1]);
  report.qOpensDrawing = await js(`!document.getElementById('veil').hidden && document.querySelector('#box h2')?.textContent === 'wanders' && !!document.querySelector('#box .drawing svg')`);
  report.qPlacedNothing = (await js(`document.querySelectorAll('.slot .chip').length`)) === before;
  await shot('4-question-dialog');
  const cl = await center('#box .close'); if (cl) await tap(...cl);

  // 4. Help, by taps: it opens, each contents link reaches its part and Back to contents returns, nothing overflows, Close closes
  await js(`scrollTo(0, 0)`); await sleep(300);
  const hb = await center('#helpBtn'); await tap(...hb);
  report.helpOpens = await js(`!document.getElementById('veil').hidden && document.getElementById('box').classList.contains('helpdoc')`);
  report.helpOverflow = await js(`[document.getElementById('box').scrollWidth - document.getElementById('box').clientWidth, document.documentElement.scrollWidth - innerWidth]`);
  report.helpLinks = {};
  const n = await js(`document.querySelectorAll('.hnav a').length`);
  for (let i = 0; i < n; i++) {
    await js(`document.querySelectorAll('.hnav a')[${i}].scrollIntoView({ block: 'center' })`); await sleep(200);
    const [x, y, title, id] = await js(`(() => { const a = document.querySelectorAll('.hnav a')[${i}], r = a.getBoundingClientRect(); return [r.x + 12, r.y + r.height / 2, a.textContent, a.getAttribute('href').slice(1)]; })()`);
    await tap(x, y);
    const top = await js(`Math.round(document.getElementById('${id}').getBoundingClientRect().top) + 0`);   // + 0: a -0 does not come back by value
    const end = await js(`(() => { const v = document.getElementById('veil'); return Math.abs(v.scrollTop + v.clientHeight - v.scrollHeight) < 2; })()`);
    let back = 'no link';
    const up = await js(`(() => { const u = document.querySelector('#${id} .hup'); if (!u || !u.offsetParent) return null; u.scrollIntoView({ block: 'center' }); const r = u.getBoundingClientRect(); return [r.x + 10, r.y + r.height / 2]; })()`);
    if (up) { await sleep(200); await tap(...up); const ct = await js(`(() => { const c = document.getElementById('help-contents'); return c ? Math.round(c.getBoundingClientRect().top) + 0 : 'gone: veil ' + document.getElementById('veil').hidden + ', box ' + document.getElementById('box').className + ' ' + (document.querySelector('#box h2')?.textContent); })()`); back = ct >= -2 && ct <= 40 ? 'back' : 'NOT BACK: ' + ct + ' (tapped ' + up.map(Math.round) + ')'; }
    report.helpLinks[title] = (top >= -2 && top <= 40 ? 'reached' : end && top < innerHeight ? 'reached (end)' : 'NOT REACHED ' + top) + ', ' + back;
  }
  await js(`document.querySelector('.hnav a[href="#help-slots"]').scrollIntoView({ block: 'center' })`); await sleep(200);
  const sl = await js(`(() => { const r = document.querySelector('.hnav a[href="#help-slots"]').getBoundingClientRect(); return [r.x + 12, r.y + r.height / 2]; })()`); await tap(...sl);
  await shot('5-help');
  await js(`document.getElementById('veil').scrollTop = 0`); await sleep(200);
  const hc = await center('#box .close'); await tap(...hc);
  report.helpCloses = await js(`document.getElementById('veil').hidden`);

  // 5. the model runs: tap Play, and the picture changes
  report.status = await js(`document.getElementById('status').textContent`);
  await js(`document.getElementById('stage').scrollIntoView({ block: 'center' })`); await sleep(300);
  const h = `(() => { const d = document.getElementById('stage').toDataURL(); let x = 0; for (let i = 0; i < d.length; i += 7) x = (x * 31 + d.charCodeAt(i)) | 0; return x; })()`;
  const h0 = await js(h);
  await js(`document.getElementById('play').scrollIntoView({ block: 'center' })`); await sleep(300);
  const pl = await center('#play'); report.playAt = await js(`document.elementFromPoint(${pl[0]}, ${pl[1]})?.id || document.elementFromPoint(${pl[0]}, ${pl[1]})?.className`);
  await tap(...pl); await sleep(3000);
  report.statusAfterPlay = await js(`document.getElementById('status').textContent`);
  await js(`document.getElementById('stage').scrollIntoView({ block: 'start' })`); await sleep(300);
  report.runs = (await js(h)) !== h0 && (await js(`document.getElementById('play').textContent`)) === 'Pause';
  await shot('6-running');
} catch (e) { report.error = String(e); }
writeFileSync(`${out}/${device}-report.json`, JSON.stringify(report, null, 1));
console.log(device, JSON.stringify(report));
chrome.kill(); await sleep(500); rmSync(prof, { recursive: true, force: true }); process.exit(0);
