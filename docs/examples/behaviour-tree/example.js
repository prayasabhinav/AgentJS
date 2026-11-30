// Points that choose what to do with a behaviour tree.
// Each point owns a tree. Every step the tree is asked what to do and tries its branches from left to right:
//   1. If tired, rest until recovered (a branch that keeps running until the point is rested).
//   2. Otherwise, if the marker is within reach, move towards it.
//   3. Otherwise, wander.
// Colour shows the point's energy, from low to high; the shape shows which branch ran last.

import {
  MovingAgent, ContinuousSpace, RandomScheduler,
  BehaviorTree, SelectorNode, SequenceNode, ConditionNode, ActionNode, NodeStatus,
} from '@prayas_abhinav/agentjs-core';

const WIDTH = 600;
const HEIGHT = 400;
const COUNT = 90;
const REACH = 220;       // how far from the marker a point notices it
const TIRED = 20;        // below this energy a point must rest
const RESTED = 80;       // a resting point carries on resting until it has this much

let marker = { x: WIDTH / 2, y: HEIGHT / 2 };

class Point extends MovingAgent {
  constructor(id, space) {
    const start = { x: Math.random() * WIDTH, y: Math.random() * HEIGHT };
    super(id, { energy: 30 + Math.random() * 70 }, start, { maxSpeed: 2.2, friction: 0.9 });
    this.space = space;
    this.doing = 'wandering';
    this.tree = this.makeTree();
  }

  makeTree() {
    const energy = () => this.getProperty('energy');
    const spend = (amount) => this.setProperty('energy', Math.max(0, energy() - amount));

    const rest = new SequenceNode('rest')
      .addChild(new ConditionNode('tired?', () => energy() < TIRED))
      .addChild(new ActionNode('rest', () => {
        this.doing = 'resting';
        this.stop();
        this.setProperty('energy', energy() + 1.5);
        return energy() >= RESTED ? NodeStatus.SUCCESS : NodeStatus.RUNNING;
      }));

    const approach = new SequenceNode('approach')
      .addChild(new ConditionNode('marker within reach?', () => this.space.distance(this.position, marker) < REACH))
      .addChild(new ActionNode('move towards it', () => {
        this.doing = 'approaching';
        this.moveToward(marker, 0.6);
        spend(0.45);
        return NodeStatus.SUCCESS;
      }));

    const wander = new ActionNode('wander', () => {
      this.doing = 'wandering';
      this.wander(0.4);
      spend(0.08);
      return NodeStatus.SUCCESS;
    });

    return new BehaviorTree(new SelectorNode('root').addChild(rest).addChild(approach).addChild(wander));
  }

  step() {
    this.tree.execute(this);
    super.step();
    this.space.moveAgent(this, this.position);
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
    const point = new Point(`point-${i}`, space);
    space.addAgent(point);
    scheduler.addAgent(point);
  }
}

// Drawing, with p5.js in instance mode. Everything below only reads the model.
const stage = document.getElementById('stage');
const readout = document.getElementById('readout');
const poleA = [143, 45, 69];
const poleB = [154, 174, 47];

new p5((p) => {
  const fit = () => p.resizeCanvas(stage.clientWidth, stage.clientWidth * (HEIGHT / WIDTH));

  p.setup = () => {
    p.createCanvas(stage.clientWidth, stage.clientWidth * (HEIGHT / WIDTH)).parent(stage);
    build();
  };
  p.windowResized = fit;

  p.mousePressed = () => {
    if (p.mouseX < 0 || p.mouseY < 0 || p.mouseX > p.width || p.mouseY > p.height) return;
    marker = { x: (p.mouseX / p.width) * WIDTH, y: (p.mouseY / p.height) * HEIGHT };
  };

  p.draw = () => {
    scheduler.step();
    p.clear();
    p.scale(p.width / WIDTH);

    p.noFill();
    p.stroke(216, 210, 197);
    p.strokeWeight(1);
    p.circle(marker.x, marker.y, REACH * 2);
    p.stroke(31, 29, 26);
    p.strokeWeight(1.5);
    p.line(marker.x - 7, marker.y, marker.x + 7, marker.y);
    p.line(marker.x, marker.y - 7, marker.x, marker.y + 7);

    const tally = { resting: 0, approaching: 0, wandering: 0 };
    for (const point of space.getAllAgents()) {
      tally[point.doing]++;
      const shade = p.lerpColor(p.color(...poleA), p.color(...poleB), Math.min(1, point.getProperty('energy') / 100));
      const { x, y } = point.position;
      if (point.doing === 'resting') {
        p.noFill();
        p.stroke(shade);
        p.strokeWeight(1.6);
        p.circle(x, y, 8);
      } else if (point.doing === 'approaching') {
        p.noStroke();
        p.fill(shade);
        p.square(x - 3.5, y - 3.5, 7);
      } else {
        p.noStroke();
        p.fill(shade);
        p.circle(x, y, 5);
      }
    }
    readout.textContent = `step ${scheduler.getCurrentStep()} · ${tally.approaching} approaching · ${tally.resting} resting · ${tally.wandering} wandering`;
  };

  document.getElementById('run').onclick = (event) => {
    if (p.isLooping()) { p.noLoop(); event.target.textContent = 'Run'; }
    else { p.loop(); event.target.textContent = 'Pause'; }
  };
  document.getElementById('reset').onclick = () => { build(); p.redraw(); };
});
