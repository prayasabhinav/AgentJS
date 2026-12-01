// Test script, appended to a copy of a page (never to the shipped page). It writes its findings into the title as JSON.
(() => {
  const errors = [];
  const q = new URLSearchParams(location.search);
  const mode = q.get('test');
  const out = (o) => { document.title = JSON.stringify({ errors, ...o }); };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const hash = (s) => { let h = 0; for (let i = 0; i < s.length; i += 7) h = (h * 31 + s.charCodeAt(i)) | 0; return h; };
  const $ = (s) => document.querySelector(s);
  const chips = (slot) => [...document.querySelectorAll(`.slot[data-slot="${slot}"] .chip span`)].map((n) => n.textContent);
  const dropEvent = (type, data) => { const dt = new DataTransfer(); if (data) dt.setData('text/plain', JSON.stringify(data)); return new DragEvent(type, { bubbles: true, cancelable: true, dataTransfer: dt }); };
  const closeHow = () => { const v = $('#veil'); if (v && !v.hidden) $('.close')?.click(); };
  addEventListener('load', async () => {
    try {
      await wait(1200); closeHow();
      if (mode === 'drag') {
        const r = {};
        const block = (name) => [...document.querySelectorAll('.block')].find((b) => b.dataset.name === name);
        block('a grid of cells').click(); block('a grid of cells').dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
        await wait(100); r.clickAndDoubleClick = chips('space').length === 0 ? 'nothing' : 'PLACED';
        const slot = $('.slot[data-slot="space"]'); const data = ['space', 'a grid of cells'];
        slot.dispatchEvent(dropEvent('dragover', data)); slot.dispatchEvent(dropEvent('drop', data));
        await wait(100); r.dragEventDrop = chips('space').join() === 'a grid of cells' ? 'placed' : 'NOT PLACED: ' + chips('space').join();
        const b = block('the eight cells around'), target = $('.slot[data-slot="noticing"]'); target.scrollIntoView({ block: 'center' }); await wait(100);
        const tr = target.getBoundingClientRect(), br = b.getBoundingClientRect();
        const pe = (type, x, y) => new PointerEvent(type, { bubbles: true, cancelable: true, pointerType: 'touch', pointerId: 7, clientX: x, clientY: y, isPrimary: true });
        b.dispatchEvent(pe('pointerdown', br.left + 20, br.top + 10));
        window.dispatchEvent(pe('pointermove', tr.left + 40, tr.top + 40));
        window.dispatchEvent(pe('pointerup', tr.left + 40, tr.top + 40));
        await wait(100); r.touchDrag = chips('noticing').join() === 'the eight cells around' ? 'placed' : 'NOT PLACED: ' + chips('noticing').join();
        const turns = $('.slot[data-slot="turns"]'); const wrong = ['rule', 'copy the majority'];
        turns.dispatchEvent(dropEvent('dragover', wrong)); turns.dispatchEvent(dropEvent('drop', wrong));
        await wait(100); r.wrongSlot = chips('turns').length === 0 && chips('rule').length === 0 && /belongs in/.test($('#toast').textContent) ? 'refused' : 'NOT REFUSED';
        r.toast = $('#toast').textContent;
        return out(r);
      }
      if (mode === 'help') {   // every block has a "?", it opens the drawing, and it never drags or places
        const r = {}, block = (name) => [...document.querySelectorAll('.block')].find((b) => b.dataset.name === name);
        r.blocks = document.querySelectorAll('.blocks .block').length; r.blockHelps = document.querySelectorAll('.blocks .block .help').length;
        const slot = $('.slot[data-slot="space"]'); slot.dispatchEvent(dropEvent('dragover', ['space', 'a grid of cells'])); slot.dispatchEvent(dropEvent('drop', ['space', 'a grid of cells']));
        await wait(100); r.dragEventDrop = chips('space').join() === 'a grid of cells' ? 'placed' : 'NOT PLACED';
        r.chips = document.querySelectorAll('.slot .chip').length; r.chipHelps = document.querySelectorAll('.slot .chip .help').length;
        const b = block('wanders'), q = b.querySelector('.help');
        q.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, pointerType: 'mouse' }));
        const ds = new DragEvent('dragstart', { bubbles: true, cancelable: true, dataTransfer: new DataTransfer() }); b.dispatchEvent(ds);
        r.dragFromHelp = ds.defaultPrevented ? 'refused' : 'STARTED';
        window.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerType: 'mouse' }));
        q.click(); await wait(200);
        const box = $('#box'), svg = box.querySelector('.drawing svg'), rect = svg?.getBoundingClientRect();
        r.dialog = !$('#veil').hidden && box.querySelector('h2')?.textContent === 'wanders' ? 'open: ' + box.querySelector('.eyebrow').textContent + ' / wanders / ' + box.querySelector('h2 + p').textContent : 'NOT OPEN';
        r.svg = svg ? Math.round(rect.width) + 'x' + Math.round(rect.height) : 'NO SVG';
        r.placedByHelp = chips('moving').length === 0 && document.querySelectorAll('.slot .chip').length === r.chips ? 'nothing' : 'PLACED';
        r.allDrawn = [...document.querySelectorAll('.blocks .block')].every((x) => JSON.parse(document.getElementById('drawings-data').textContent)[x.dataset.part]?.[x.dataset.name]) ? 'yes' : 'NO';
        return out(r);
      }
      if (mode === 'helpdoc') {   // Help opens, every contents link reaches its part, nothing overflows, and it closes
        const r = { links: {} };
        $('#helpBtn').click(); await wait(300);
        const veil = $('#veil'), box = $('#box');
        r.opens = !veil.hidden && box.classList.contains('helpdoc');
        const links = [...box.querySelectorAll('.hnav a')];
        r.parts = box.querySelectorAll('.hsec').length; r.contents = links.length;
        for (const a of links) {
          a.click(); await wait(150);
          const sec = document.getElementById(a.getAttribute('href').slice(1)), top = Math.round(sec.getBoundingClientRect().top);
          const atBottom = Math.abs(veil.scrollTop + veil.clientHeight - veil.scrollHeight) < 2;
          r.links[a.textContent] = top >= -2 && top <= 40 ? 'at top' : atBottom && top < innerHeight - 60 ? 'in view (end of Help)' : 'NOT REACHED: top ' + top;
        }
        r.hashUnchanged = location.hash === '';
        r.overflow = { box: box.scrollWidth - box.clientWidth, page: document.documentElement.scrollWidth - innerWidth, wide: [...box.querySelectorAll('*')].filter((n) => n.getBoundingClientRect().right > box.getBoundingClientRect().right + 1).map((n) => n.tagName + '.' + n.className).slice(0, 5) };
        r.figures = box.querySelectorAll('.hfig svg').length; r.slotCards = box.querySelectorAll('.hslot').length;
        box.querySelector('.hnav a[href="#help-slots"]').click(); await wait(200);
        if (q.get('shot') === 'top') { veil.scrollTop = 0; await wait(100); }
        if (q.get('close') !== 'no') { box.querySelector('.close').click(); await wait(100); r.closes = veil.hidden; }
        return out(r);
      }
      if (mode === 'drawings') {   // a contact sheet of every drawing, as the dialog shows it
        const D = JSON.parse(document.getElementById('drawings-data').textContent);
        const s = document.createElement('div'); s.style.cssText = 'display:grid;grid-template-columns:repeat(5,1fr);gap:14px;padding:16px;background:var(--sheet)';
        for (const [part, els] of Object.entries(D)) for (const [name, svg] of Object.entries(els)) {
          const c = document.createElement('div'); c.className = 'explain'; c.innerHTML = '<p class="eyebrow">' + part + '</p><b style="font-size:13px">' + name + '</b><div class="drawing">' + svg + '</div>'; s.append(c);
        }
        document.body.replaceChildren(s); await wait(300);
        return out({ drawings: s.children.length });
      }
      if (mode === 'exemplar') {
        const hist = [hash($('#stage').toDataURL())];
        const status0 = $('#status').textContent;
        $('#play').click();
        for (let i = 0; i < 4; i++) { await wait(900); hist.push(hash($('#stage').toDataURL())); }
        const chartHashes = [...document.querySelectorAll('#charts canvas')].map((c) => hash(c.toDataURL()));
        return out({ slug: location.hash.slice(1), status0, status: $('#status').textContent, frames: new Set(hist).size, framesOf: hist.length, charts: chartHashes.length, slots: document.querySelectorAll('.slot .chip').length, title: $('#title').textContent, problem: /cannot run/.test($('#status').textContent) });
      }
      if (mode === 'io') {
        const blobs = []; const orig = URL.createObjectURL; URL.createObjectURL = (b) => { blobs.push(b); return orig(b); };
        const modelText = () => $('#modelText').textContent;
        for (const b of document.querySelectorAll('#tabs button')) if (b.dataset.tab === 'json') b.click();
        const before = modelText();
        $('#saveBtn').click(); $('#yamlBtn').click(); await wait(300);
        const texts = await Promise.all(blobs.map((b) => b.text()));
        const result = { jsonSaved: texts[0].length, yamlSaved: texts[1].length, yamlLooksYaml: !texts[1].trim().startsWith('{') };
        const openAs = async (text, name) => {
          $('#newBtn').click(); await wait(300);
          const dt = new DataTransfer(); dt.items.add(new File([text], name)); const inp = $('#openFile'); inp.files = dt.files; inp.dispatchEvent(new Event('change'));
          await wait(600); closeHow();
          for (const b of document.querySelectorAll('#tabs button')) if (b.dataset.tab === 'json') b.click();
          return modelText();
        };
        result.jsonSame = (await openAs(texts[0], 'a.json')) === before;
        const y = await openAs(texts[1], 'a.yaml'); result.yamlSame = y === before;
        if (!result.yamlSame) { let i = 0; while (y[i] === before[i]) i++; result.diffAt = [before.slice(Math.max(0, i - 60), i + 60), y.slice(Math.max(0, i - 60), i + 60)]; }
        return out(result);
      }
      if (mode === 'export') {
        const blobs = []; const orig = URL.createObjectURL; URL.createObjectURL = (b) => { blobs.push(b); return orig(b); };
        $('#pageBtn').click(); await wait(2500); $('#codeBtn').click(); await wait(300);
        const page = await blobs[0].text(), code = await blobs[1].text();
        for (const [id, t] of [['page', page], ['code', code]]) { const ta = document.createElement('textarea'); ta.id = 'out-' + id; ta.value = t; document.body.append(ta); }
        const sp = $('#specBtn'); sp.click(); await wait(200);
        return out({ page: page.length, code: code.length, blobs: blobs.length });
      }
      if (mode === 'keying') {   // the small model: export refused, keyed by pressing the page's own buttons until the gate passes, export then works
        const r = {};
        const blobs = []; const orig = URL.createObjectURL; URL.createObjectURL = (b) => { blobs.push(b); return orig(b); };
        r.titleBefore = $('#title').textContent;
        $('#pageBtn').click(); $('#codeBtn').click(); await wait(300);
        r.refusedWhileUntrained = blobs.length === 0 && /not been trained on your keys/.test($('#toast').textContent) ? 'refused' : 'NOT REFUSED';
        r.verdictBefore = $('.keyer .verdict')?.textContent;
        [...document.querySelectorAll('.keyer .btn')].find((b) => /Key situations/.test(b.textContent)).click();
        const facts = () => [...document.querySelectorAll('#sheet .facts li')].map((x) => x.textContent).join(', ');
        const rule = (t) => {   // opinion above a half goes left if across is past the middle, otherwise up; the rest go right or down
          const [, across, , opinion] = /across ([\d.]+), down ([\d.]+), opinion ([\d.]+)/.exec(t);
          return Number(opinion) > 0.5 ? (Number(across) > 0.5 ? 'left' : 'up') : (Number(across) > 0.5 ? 'right' : 'down');
        };
        let pressed = 0, last = '';
        const verdict = () => document.querySelector('#sheetProgress .verdict');
        const stopAt = Number(q.get('stop') || 0);
        for (let i = 0; i < 400; i++) {
          if (stopAt && pressed >= stopAt) return out({ ...r, stoppedAt: pressed });
          let t = ''; for (let w = 0; w < 1200 && (!(t = facts()) || t === last); w++) await wait(50);
          if (!t || t === last) { errors.push('no next situation after ' + pressed + ' keys'); break; }
          if (verdict()?.classList.contains('ok')) break;
          const want = rule(t);
          [...document.querySelectorAll('#sheet .moves button')].find((b) => b.querySelector('b').textContent === want).click();
          pressed++; last = t;
          await wait(30);
        }
        for (let w = 0; w < 600 && !verdict()?.classList.contains('ok'); w++) await wait(100);   // a training that is still running
        r.keysPressed = pressed; r.count = $('#sheetProgress .count')?.textContent; r.passed = verdict()?.classList.contains('ok') ? 'passed' : 'NOT PASSED: ' + verdict()?.textContent;
        r.bars = [...document.querySelectorAll('#sheetProgress .bar b')].map((b) => b.textContent);
        closeHow(); $('.close')?.click(); await wait(300);
        $('#pageBtn').click(); await wait(2500); $('#codeBtn').click(); await wait(300);
        r.exportedAfter = blobs.length === 2 ? 'exported' : 'NOT EXPORTED: ' + blobs.length;
        [...document.querySelectorAll('.keyer .btn')].find((b) => /Compare runs/.test(b.textContent)).click();
        for (let w = 0; w < 1200 && !document.getElementById('compareTrained'); w++) await wait(100);
        r.untrainedMoved = Number(document.getElementById('compareUntrained')?.dataset.value); r.trainedMoved = Number(document.getElementById('compareTrained')?.dataset.value);
        r.differ = Math.abs(r.trainedMoved - r.untrainedMoved) >= 1 ? 'differ' : 'SAME';
        if (q.get('hold')) return out({ ...r, held: true });
        if (q.get('panel')) { $('.close')?.click(); document.querySelector('.keyer').scrollIntoView({ block: 'center' }); await wait(300); return out({ ...r, panel: true }); }
        $('.close')?.click(); await wait(300);
        const page = await blobs[0].text(), code = await blobs[1].text();
        for (const b of document.querySelectorAll('#tabs button')) if (b.dataset.tab === 'json') b.click();
        for (const [id, t] of [['page', page], ['code', code], ['json', $('#modelText').textContent]]) { const ta = document.createElement('textarea'); ta.id = 'out-' + id; ta.value = t; document.body.append(ta); }
        r.page = page.length; r.code = code.length;
        return out(r);
      }
      if (mode === 'saved') {   // the exported page, run from disk
        const stage = $('#stage'); const hist = [hash(stage.toDataURL())];
        $('#play').click();
        for (let i = 0; i < 4; i++) { await wait(900); hist.push(hash(stage.toDataURL())); }
        return out({ frames: new Set(hist).size, status: $('#status').textContent, charts: document.querySelectorAll('#charts canvas').length });
      }
    } catch (e) { errors.push('test: ' + e.message); out({}); }
  });
  const err = (m) => errors.push(String(m));
  addEventListener('error', (e) => err(e.message));
  addEventListener('unhandledrejection', (e) => err('rejection ' + (e.reason && e.reason.message || e.reason)));
  const ce = console.error; console.error = (...a) => { err('console.error ' + a.join(' ')); ce(...a); };
})();
