// NSMnum: each agent type run by its own small model.
// A Reader and a Walker each get a row in an NSMnumTable: a model, a list of actions, and the action to take on none.
// The models here are UNTRAINED TensorFlow.js choosers, so their answers mean nothing. A model answers only with the
// place of an action in its list, or none. A weak answer, or the model's own none output, makes the agent run the row's
// "none" action (waiting still). A real NSMnum is trained on the keys of the person it works for, not on this page.

import { MLAgent, NSMnumTable, TensorFlowChooser } from '@prayas_abhinav/agentjs-core';
import * as tf from '@tensorflow/tfjs';

const WORLD = 1000;        // MLAgent keeps its agents inside 0 to 1000 on both axes
const STEP = 4;            // how far one MOVE action takes an agent
const EACH = 20;           // agents of each type

class Reader extends MLAgent {}
class Walker extends MLAgent {}

const move = (dx, dy) => ({ type: 'MOVE', parameters: { dx, dy } });
const readerActions = [move(STEP, 0), move(-STEP, 0)];                                   // place 0: right, place 1: left
const walkerActions = [move(0, -STEP), move(0, STEP), move(STEP, 0), move(-STEP, 0)];   // up, down, right, left
const wait = { type: 'CHANGE_PROPERTY', parameters: { property: 'waiting', absolute: 1 } };

// What a model reads about an agent: where it is, as two numbers from 0 to 1.
const encode = (state) => [state.position.x / WORLD, state.position.y / WORLD];

let threshold = 0;         // an answer whose highest output is below this counts as none
let agents = [];
let models = {};
let tally = {};

function makeAgents() {
  agents = [];
  for (const [kind, Type] of [['reader', Reader], ['walker', Walker]]) {
    for (let i = 0; i < EACH; i++) {
      const agent = new Type();
      agent.setPosition({ x: 100 + Math.random() * 800, y: 100 + Math.random() * 800 });
      agent.on('mlPrediction', ({ action }) => count(kind, action));
      agents.push(agent);
    }
  }
}

function count(kind, action) {
  const actions = kind === 'reader' ? readerActions : walkerActions;
  const place = action === wait ? 'none' : actions.indexOf(action);
  tally[kind][place] = (tally[kind][place] ?? 0) + 1;
}

// A new table around the same models, so the threshold can change without losing them.
async function assign() {
  const table = new NSMnumTable([
    { agentType: Reader, model: new TensorFlowChooser(models.reader, encode, threshold), actions: readerActions, none: wait },
    { agentType: Walker, model: new TensorFlowChooser(models.walker, encode, threshold), actions: walkerActions, none: wait },
  ]);
  await table.assign(agents);
}

async function build() {
  for (const model of Object.values(models)) model.dispose();
  models = {
    reader: TensorFlowChooser.create(2, readerActions.length),
    walker: TensorFlowChooser.create(2, walkerActions.length),
  };
  tally = { reader: {}, walker: {} };
  makeAgents();
  await assign();
}

// Drawing, with p5.js in instance mode. Everything below only reads the model.
const stage = document.getElementById('stage');
const readout = document.getElementById('readout');
const bars = document.getElementById('bars');
const names = { reader: ['right', 'left'], walker: ['up', 'down', 'right', 'left'] };
const ink = '#1f1d1a';
const poleA = '#8f2d45';
const poleB = '#9aae2f';

function showTally() {
  bars.replaceChildren();
  for (const kind of ['reader', 'walker']) {
    const row = document.createElement('div');
    row.className = 'bar-row';
    const total = Object.values(tally[kind]).reduce((a, b) => a + b, 0) || 1;
    const title = document.createElement('span');
    title.className = 'bar-title';
    title.textContent = kind === 'reader' ? 'Readers' : 'Walkers';
    row.append(title);
    [...names[kind], 'none'].forEach((name, i) => {
      const place = name === 'none' ? 'none' : i;
      const share = (tally[kind][place] ?? 0) / total;
      const cell = document.createElement('span');
      cell.className = 'bar-cell';
      cell.innerHTML = '<span class="bar-name"></span><span class="bar-track"><span class="bar-fill"></span></span><span class="bar-share"></span>';
      cell.querySelector('.bar-name').textContent = name;
      cell.querySelector('.bar-fill').style.width = `${Math.round(share * 100)}%`;
      cell.querySelector('.bar-fill').dataset.none = name === 'none';
      cell.querySelector('.bar-share').textContent = `${Math.round(share * 100)}%`;
      row.append(cell);
    });
    bars.append(row);
  }
}

await tf.setBackend('cpu');
await tf.ready();
await build();

let busy = false;
let steps = 0;

new p5((p) => {
  const fit = () => p.resizeCanvas(stage.clientWidth, stage.clientWidth * 0.5);

  p.setup = () => {
    p.createCanvas(stage.clientWidth, stage.clientWidth * 0.5).parent(stage);
    p.frameRate(15);
  };
  p.windowResized = fit;

  p.draw = () => {
    if (!busy) {
      busy = true;
      Promise.all(agents.map((agent) => agent.step())).then(() => { steps++; busy = false; });
    }
    p.clear();
    const sx = p.width / WORLD;
    const sy = p.height / WORLD;
    for (const agent of agents) {
      const x = agent.position.x * sx;
      const y = agent.position.y * sy;
      const reader = agent instanceof Reader;
      p.strokeWeight(1.5);
      if (agent.getProperty('waiting')) {
        p.noFill();
        p.stroke(ink);
      } else {
        p.noStroke();
        p.fill(reader ? poleA : poleB);
      }
      if (reader) p.circle(x, y, 11); else p.square(x - 5, y - 5, 10);
    }
    for (const agent of agents) agent.setProperty('waiting', 0);
    readout.textContent = `step ${steps} · threshold ${threshold.toFixed(2)}`;
    showTally();
  };

  const slider = document.getElementById('threshold');
  const value = document.getElementById('threshold-value');
  const show = () => { value.textContent = Number(slider.value).toFixed(2); };
  slider.oninput = async () => { threshold = Number(slider.value); show(); await assign(); };
  show();

  document.getElementById('run').onclick = (event) => {
    if (p.isLooping()) { p.noLoop(); event.target.textContent = 'Run'; }
    else { p.loop(); event.target.textContent = 'Pause'; }
  };
  document.getElementById('reset').onclick = async () => { await build(); };
});
