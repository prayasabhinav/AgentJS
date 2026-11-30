// Opinions passed along connections.
// A NetworkManager holds who is connected to whom. Each step, every point looks at the points it is connected to
// and moves its opinion halfway towards the average of those whose opinion is within TOLERANCE of its own.
// Shortcuts across the ring decide whether opinions end up in one group or several.

import { BaseAgent, NetworkManager, ConnectionType, RandomScheduler } from '@prayas_abhinav/agentjs-core';

const COUNT = 40;
const REACH = 2;         // each point starts connected to this many neighbours on each side of the ring

let tolerance = 0.3;     // opinions further apart than this do not pull on each other
let shortcuts = 0.1;     // the chance that a connection is rewired to a point anywhere on the ring

class Reader extends BaseAgent {
  constructor(id, opinion, network, byId) {
    super(id, { opinion });
    this.network = network;
    this.byId = byId;
  }

  step() {
    const mine = this.getProperty('opinion');
    const near = this.network.getConnections(this.id)
      .map((connection) => this.byId.get(connection.target).getProperty('opinion'))
      .filter((theirs) => Math.abs(theirs - mine) <= tolerance);
    if (near.length === 0) return;
    const average = near.reduce((sum, value) => sum + value, 0) / near.length;
    this.setProperty('opinion', mine + 0.5 * (average - mine));
  }
}

let network;
let scheduler;
let readers;
let byId;

function connect(from, to) {
  network.addConnection(readers[from].id, readers[to].id, ConnectionType.SUPPORTIVE, 0.5);
  network.addConnection(readers[to].id, readers[from].id, ConnectionType.SUPPORTIVE, 0.5);
}

function build() {
  network = new NetworkManager({ maxConnections: 20, enableAutoDecay: false });
  scheduler = new RandomScheduler();
  readers = [];
  byId = new Map();
  for (let i = 0; i < COUNT; i++) {
    const reader = new Reader(`reader-${i}`, Math.random(), network, byId);
    readers.push(reader);
    byId.set(reader.id, reader);
    scheduler.addAgent(reader);
  }
  for (let i = 0; i < COUNT; i++) {
    for (let k = 1; k <= REACH; k++) {
      let to = (i + k) % COUNT;
      if (Math.random() < shortcuts) to = Math.floor(Math.random() * COUNT);
      if (to !== i) connect(i, to);
    }
  }
}

// The number of groups: opinions sorted, a new group starting wherever two neighbours in the order are 0.05 apart.
function groups() {
  const sorted = readers.map((reader) => reader.getProperty('opinion')).sort((a, b) => a - b);
  let count = 1;
  for (let i = 1; i < sorted.length; i++) if (sorted[i] - sorted[i - 1] > 0.05) count++;
  return count;
}

// Drawing, with p5.js in instance mode. Everything below only reads the model.
const stage = document.getElementById('stage');
const readout = document.getElementById('readout');
const poleA = [143, 45, 69];
const poleB = [154, 174, 47];

new p5((p) => {
  const fit = () => p.resizeCanvas(stage.clientWidth, Math.min(stage.clientWidth, 520));

  p.setup = () => {
    p.createCanvas(stage.clientWidth, Math.min(stage.clientWidth, 520)).parent(stage);
    p.frameRate(12);
    build();
  };
  p.windowResized = fit;

  p.draw = () => {
    scheduler.step();
    p.clear();
    const radius = Math.min(p.width, p.height) * 0.4;
    const place = (i) => [p.width / 2 + radius * Math.cos((i / COUNT) * Math.PI * 2 - Math.PI / 2),
                          p.height / 2 + radius * Math.sin((i / COUNT) * Math.PI * 2 - Math.PI / 2)];

    p.stroke(200, 192, 178);
    p.strokeWeight(1);
    readers.forEach((reader, i) => {
      for (const connection of network.getConnections(reader.id)) {
        const j = readers.indexOf(byId.get(connection.target));
        if (j > i) { const [x1, y1] = place(i); const [x2, y2] = place(j); p.line(x1, y1, x2, y2); }
      }
    });

    p.noStroke();
    readers.forEach((reader, i) => {
      const t = reader.getProperty('opinion');
      p.fill(p.lerpColor(p.color(...poleA), p.color(...poleB), t));
      const [x, y] = place(i);
      p.circle(x, y, 14);
    });

    const analysis = network.getNetworkAnalysis();
    const found = groups();
    readout.textContent = `step ${scheduler.getCurrentStep()} · ${found} group${found === 1 ? '' : 's'} of opinion · ${analysis.edgeCount} connections, ${analysis.components} connected part${analysis.components === 1 ? '' : 's'}`;
  };

  const bind = (id, apply, text) => {
    const input = document.getElementById(id);
    const label = document.getElementById(`${id}-value`);
    input.oninput = () => { apply(Number(input.value)); label.textContent = text(Number(input.value)); };
    label.textContent = text(Number(input.value));
    apply(Number(input.value));
  };
  bind('tolerance', (v) => { tolerance = v; }, (v) => v.toFixed(2));
  bind('shortcuts', (v) => { shortcuts = v; }, (v) => `${Math.round(v * 100)}%`);

  document.getElementById('run').onclick = (event) => {
    if (p.isLooping()) { p.noLoop(); event.target.textContent = 'Run'; }
    else { p.loop(); event.target.textContent = 'Pause'; }
  };
  document.getElementById('reset').onclick = () => { build(); p.redraw(); };
});
