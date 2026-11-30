// Walkers in a continuous space.
// Each walker is a MovingAgent that wanders. The ContinuousSpace wraps it at the edges
// and answers one question each frame: which other walkers are within NEAR of it?

import { MovingAgent, ContinuousSpace, RandomScheduler } from '@prayas_abhinav/agentjs-core';

const WIDTH = 600;
const HEIGHT = 400;
const COUNT = 140;
const NEAR = 32;

class Walker extends MovingAgent {
  constructor(id, space) {
    const start = { x: Math.random() * WIDTH, y: Math.random() * HEIGHT };
    super(id, {}, start, { maxSpeed: 1.4, friction: 0.92 });
    this.space = space;
  }

  step() {
    this.wander(0.35);                         // a small push in a random direction
    super.step();                              // MovingAgent applies friction and its top speed, then moves
    this.space.moveAgent(this, this.position); // the space wraps it at the edges and updates its index
  }

  neighbours() {
    return this.space.findNeighbors(this.position, NEAR, { filterFn: (other) => other !== this }).items;
  }
}

let space;
let scheduler;

function build() {
  space = new ContinuousSpace({
    width: WIDTH,
    height: HEIGHT,
    boundaryType: 'periodic',
    enableSpatialIndex: true,
    maxObjectsPerNode: 10,
    maxTreeDepth: 6,
  });
  scheduler = new RandomScheduler();
  for (let i = 0; i < COUNT; i++) {
    const walker = new Walker(`walker-${i}`, space);
    space.addAgent(walker);
    scheduler.addAgent(walker);
  }
}

// Drawing, with p5.js in instance mode. Everything below only reads the model.
const stage = document.getElementById('stage');
const readout = document.getElementById('readout');
const ink = '#1f1d1a';
const crowded = '#8f2d45';

new p5((p) => {
  const fit = () => p.resizeCanvas(stage.clientWidth, stage.clientWidth * (HEIGHT / WIDTH));

  p.setup = () => {
    p.createCanvas(stage.clientWidth, stage.clientWidth * (HEIGHT / WIDTH)).parent(stage);
    build();
  };
  p.windowResized = fit;

  p.draw = () => {
    scheduler.step();
    p.clear();
    p.scale(p.width / WIDTH);

    let inGroups = 0;
    for (const walker of space.getAllAgents()) {
      const near = walker.neighbours();
      p.stroke(200, 192, 178);
      p.strokeWeight(0.6);
      for (const other of near) p.line(walker.position.x, walker.position.y, other.position.x, other.position.y);
      if (near.length >= 3) inGroups++;
      p.noStroke();
      p.fill(near.length >= 3 ? crowded : ink);
      p.circle(walker.position.x, walker.position.y, near.length >= 3 ? 6 : 4);
    }
    readout.textContent = `step ${scheduler.getCurrentStep()} · ${inGroups} of ${COUNT} walkers have three or more within ${NEAR}`;
  };

  document.getElementById('run').onclick = (event) => {
    if (p.isLooping()) { p.noLoop(); event.target.textContent = 'Run'; }
    else { p.loop(); event.target.textContent = 'Pause'; }
  };
  document.getElementById('reset').onclick = () => { build(); p.redraw(); };
});
