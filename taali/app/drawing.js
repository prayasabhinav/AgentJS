// The picture and the charts. taali draws with these two functions, and the saved web page carries their text, so the picture
// in the page and the picture in taali are the same code. Each is self-contained: everything it needs comes in as an argument.

export const KIND_NAMES = ['teal', 'plum', 'ochre', 'sky', 'slate'];
export const KIND_COLOURS = ['#178282', '#732660', '#a1740f', '#4a86b8', '#59606b'];

// state: what model.state() returns. o: { colours, byOpinion, ink, line, faint }
export function drawPicture(ctx, W, H, state, o) {
  ctx.clearRect(0, 0, W, H);
  const space = state.space, agents = state.agents;
  const mix = (t) => {   // between the first two colours, for an opinion from 0 to 1
    const a = [23, 130, 130], b = [115, 38, 96];
    return 'rgb(' + a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',') + ')';
  };
  const paint = (a) => (o.byOpinion ? mix(Math.max(0, Math.min(1, a.opinion))) : o.colours[a.kindIndex % o.colours.length]);
  const shape = (a, x, y, r) => {   // one shape for each kind, hollow while resting
    ctx.beginPath();
    const k = a.kindIndex % 5;
    if (k === 0) ctx.arc(x, y, r, 0, Math.PI * 2);
    else if (k === 1) ctx.rect(x - r, y - r, 2 * r, 2 * r);
    else if (k === 2) { ctx.moveTo(x, y - r * 1.2); ctx.lineTo(x + r * 1.1, y + r * 0.8); ctx.lineTo(x - r * 1.1, y + r * 0.8); ctx.closePath(); }
    else if (k === 3) { ctx.moveTo(x, y - r * 1.3); ctx.lineTo(x + r * 1.3, y); ctx.lineTo(x, y + r * 1.3); ctx.lineTo(x - r * 1.3, y); ctx.closePath(); }
    else { ctx.moveTo(x - r * 1.2, y); ctx.lineTo(x + r * 1.2, y); ctx.moveTo(x, y - r * 1.2); ctx.lineTo(x, y + r * 1.2); }
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = paint(a);
    ctx.fillStyle = paint(a);
    if (a.resting || k === 4) ctx.stroke(); else ctx.fill();
  };
  if (space.kind === 'a grid of cells') {
    const cell = Math.min(W / space.width, H / space.height), ox = (W - cell * space.width) / 2, oy = (H - cell * space.height) / 2;
    ctx.strokeStyle = o.line; ctx.lineWidth = 1; ctx.strokeRect(ox + 0.5, oy + 0.5, cell * space.width, cell * space.height);
    for (const a of agents) {
      const x = ox + a.x * cell, y = oy + a.y * cell, pad = cell > 6 ? 1 : 0;
      ctx.fillStyle = paint(a); ctx.strokeStyle = paint(a); ctx.lineWidth = 1.5;
      if (a.resting) ctx.strokeRect(x + pad + 0.75, y + pad + 0.75, cell - 2 * pad - 1.5, cell - 2 * pad - 1.5);
      else ctx.fillRect(x + pad, y + pad, cell - 2 * pad, cell - 2 * pad);
    }
  } else if (space.kind === 'an open plane') {
    const s = Math.min(W / space.width, H / space.height), ox = (W - s * space.width) / 2, oy = (H - s * space.height) / 2;
    ctx.strokeStyle = o.line; ctx.lineWidth = 1; ctx.strokeRect(ox + 0.5, oy + 0.5, s * space.width, s * space.height);
    for (const a of agents) shape(a, ox + a.x * s, oy + a.y * s, 3.4);
  } else {
    const s = Math.min(W, H) * 0.94, ox = (W - s) / 2, oy = (H - s) / 2;
    ctx.strokeStyle = o.faint; ctx.lineWidth = 1; ctx.beginPath();
    for (const [i, j] of state.links) { const p = agents[i], q = agents[j]; ctx.moveTo(ox + p.x * s, oy + p.y * s); ctx.lineTo(ox + q.x * s, oy + q.y * s); }
    ctx.stroke();
    for (const a of agents) shape(a, ox + a.x * s, oy + a.y * s, agents.length > 80 ? 3 : 5);
  }
}

// series: [{ colour, values }], drawn as lines over the steps so far. o: { min, max, ink, line, faint }
export function drawLines(ctx, W, H, series, o) {
  ctx.clearRect(0, 0, W, H);
  const left = 34, bottom = H - 16, top = 8, right = W - 8;
  let lo = o.min, hi = o.max;
  if (lo === undefined || hi === undefined) {
    const all = series.flatMap((s) => s.values);
    lo = 0; hi = Math.max(1, ...all);
  }
  ctx.font = '11px Spline Sans Mono, Menlo, Consolas, monospace';
  ctx.fillStyle = o.ink; ctx.strokeStyle = o.faint; ctx.lineWidth = 1;
  for (const f of [0, 0.5, 1]) {
    const y = bottom - f * (bottom - top);
    ctx.beginPath(); ctx.moveTo(left, y + 0.5); ctx.lineTo(right, y + 0.5); ctx.stroke();
    const v = lo + f * (hi - lo);
    ctx.fillText(hi - lo > 2 ? String(Math.round(v)) : v.toFixed(1), 2, y + 4);
  }
  ctx.strokeStyle = o.line; ctx.beginPath(); ctx.moveTo(left, top); ctx.lineTo(left, bottom + 0.5); ctx.lineTo(right, bottom + 0.5); ctx.stroke();
  const n = Math.max(2, ...series.map((s) => s.values.length));
  for (const s of series) {
    ctx.strokeStyle = s.colour; ctx.lineWidth = 2; ctx.beginPath();
    s.values.forEach((v, i) => {
      const x = left + (i / (n - 1)) * (right - left), y = bottom - ((v - lo) / (hi - lo || 1)) * (bottom - top);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
  }
  ctx.fillStyle = o.ink; ctx.fillText('step ' + (n - 1), right - 52, H - 3);
}
