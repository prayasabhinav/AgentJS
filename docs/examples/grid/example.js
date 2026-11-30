// A grid of two kinds of cell-dwellers, each of which moves when too few of its neighbours are its own kind.
// Grid2D finds the neighbouring cells; a RandomScheduler gives each dweller its turn in a new order every step.
// Nobody asks for clusters, yet clusters form: even a mild preference, applied by everyone, sorts the grid.
// A few dwellers also move each step for no reason, so the grid never quite settles.

import { BaseAgent, Grid2D, RandomScheduler } from '@prayas_abhinav/agentjs-core';

const SIZE = 36;          // cells along each side
const FILLED = 0.82;      // share of cells that hold a dweller
const CELL = 14;          // drawn size of a cell, before the canvas is fitted to the page

const CHURN = 3;          // dwellers that move for reasons of their own, each step

let tolerance = 0.4;      // a dweller stays when at least this share of its neighbours are its own kind

class Dweller extends BaseAgent {
  constructor(id, kind, grid) {
    super(id, { kind });
    this.grid = grid;
  }

  // The share of occupied neighbouring cells that hold my own kind, or null when I have no neighbours.
  sameShare() {
    const here = this.grid.getAgentGridCoordinate(this);
    let same = 0;
    let all = 0;
    for (const cell of this.grid.getCellNeighbors(here)) {
      for (const other of this.grid.getAgentsAtCell(cell)) {
        all++;
        if (other.getProperty('kind') === this.getProperty('kind')) same++;
      }
    }
    return all === 0 ? null : same / all;
  }

  isContent() {
    const share = this.sameShare();
    return share === null || share >= tolerance;
  }

  step() {
    if (this.isContent()) return;
    const empty = this.grid.getEmptyCells();
    if (empty.length === 0) return;
    this.grid.placeAgentAtCell(this, empty[Math.floor(Math.random() * empty.length)]);
  }
}

let grid;
let scheduler;
let dwellers;

function churn() {
  for (let i = 0; i < CHURN; i++) {
    const empty = grid.getEmptyCells();
    const dweller = dwellers[Math.floor(Math.random() * dwellers.length)];
    grid.placeAgentAtCell(dweller, empty[Math.floor(Math.random() * empty.length)]);
  }
}

function build() {
  grid = new Grid2D({
    width: SIZE,
    height: SIZE,
    boundaryType: 'absorbing',
    rows: SIZE,
    cols: SIZE,
    neighborhoodType: 'moore',   // the eight cells around a cell
    allowMultipleOccupancy: false,
  });
  scheduler = new RandomScheduler();
  dwellers = [];

  const cells = [];
  for (let row = 0; row < SIZE; row++) for (let col = 0; col < SIZE; col++) cells.push({ row, col });
  cells.sort(() => Math.random() - 0.5);

  const count = Math.round(SIZE * SIZE * FILLED);
  for (let i = 0; i < count; i++) {
    const dweller = new Dweller(`dweller-${i}`, i % 2 === 0 ? 'a' : 'b', grid);
    grid.addAgent(dweller, grid.gridToPosition(cells[i]));
    scheduler.addAgent(dweller);
    dwellers.push(dweller);
  }
}

// Drawing, with p5.js in instance mode. Everything below only reads the model.
const stage = document.getElementById('stage');
const readout = document.getElementById('readout');
const poleA = '#8f2d45';
const poleB = '#9aae2f';

new p5((p) => {
  const fit = () => p.resizeCanvas(stage.clientWidth, stage.clientWidth);

  p.setup = () => {
    p.createCanvas(stage.clientWidth, stage.clientWidth).parent(stage);
    p.frameRate(10);
    build();
  };
  p.windowResized = fit;

  p.draw = () => {
    scheduler.step();
    churn();
    p.clear();
    p.scale(p.width / (SIZE * CELL));
    p.noStroke();

    let moving = 0;
    let shares = 0;
    let counted = 0;
    for (const dweller of dwellers) {
      const at = grid.getAgentGridCoordinate(dweller);
      p.fill(dweller.getProperty('kind') === 'a' ? poleA : poleB);
      p.rect(at.col * CELL + 1, at.row * CELL + 1, CELL - 2, CELL - 2);
      const share = dweller.sameShare();
      if (share !== null) { shares += share; counted++; }
      if (!dweller.isContent()) moving++;
    }
    const mean = counted ? Math.round((shares / counted) * 100) : 0;
    readout.textContent = `step ${scheduler.getCurrentStep()} · ${moving} of ${dwellers.length} want to move · neighbours of the same kind: ${mean}% on average`;
  };

  const slider = document.getElementById('tolerance');
  const value = document.getElementById('tolerance-value');
  slider.oninput = () => { tolerance = Number(slider.value); value.textContent = `${Math.round(tolerance * 100)}%`; };
  value.textContent = `${Math.round(tolerance * 100)}%`;
  slider.value = tolerance;

  document.getElementById('run').onclick = (event) => {
    if (p.isLooping()) { p.noLoop(); event.target.textContent = 'Run'; }
    else { p.loop(); event.target.textContent = 'Pause'; }
  };
  document.getElementById('reset').onclick = () => { build(); p.redraw(); };
});
