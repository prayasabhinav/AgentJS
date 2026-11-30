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
