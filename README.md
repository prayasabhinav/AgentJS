# AgentJS Core Framework

[![npm version](https://img.shields.io/npm/v/@prayas_abhinav/agentjs-core)](https://www.npmjs.com/package/@prayas_abhinav/agentjs-core)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2%2B-blue)](https://www.typescriptlang.org/)

A powerful, TypeScript-first agent-based modeling framework with built-in p5.js visualization, designed for creating interactive simulations, social impact games, and educational experiences.

**Live examples, a guide and the API reference: https://prayasabhinav.github.io/AgentJS/**

## 🎯 Description

AgentJS Core is a comprehensive framework for building agent-based models (ABMs) in the browser or Node.js. It provides a robust foundation for simulating complex systems through autonomous agents that interact within defined environments. Whether you're modeling social networks, ecological systems, economic markets, or creating educational games about social dynamics, AgentJS Core offers the tools you need.

### Key Features

- 🤖 **Flexible Agent System** - Create diverse agent types with customizable behaviors
- 🌍 **Multiple Environment Types** - Grid-based and continuous space environments
- 🎨 **Built-in Visualization** - p5.js-powered rendering with camera controls and effects
- 🧠 **ML Integration** - TensorFlow.js support for intelligent agent behaviors
- 🔢 **NSMnum** - each agent type run by its own small model, which answers only with the number of an action from a list or none, trained on your own keys ([NSMnum syntax](https://syntax.prayasabhinav.net/nsmnum/))
- 📊 **Data Analysis** - Comprehensive metrics collection and export capabilities
- ⚙️ **Settings** - Checked settings with presets, saved and loaded as JSON (your code builds the model from them)
- 🎮 **Game-Ready** - Designed for educational games and interactive simulations
- 📦 **TypeScript First** - Full type safety and excellent IDE support
- ⚡ **Performance Optimized** - Spatial indexing, object pooling, and efficient scheduling

## 🚀 Quick Start

### Installation

```bash
npm install @prayas_abhinav/agentjs-core p5
```

Note: p5.js is a peer dependency and must be installed separately.

From 1.1.0, which adds NSMnum, the package is `@prayas_abhinav/agentjs-core`; version 1.0.1 stays on npm under the old name, `agentjs-core`. To build it from this repository instead:

```bash
git clone https://github.com/prayasabhinav/AgentJS.git
cd AgentJS
npm ci
npm run build
```

### Basic Example

Walkers in a continuous space, run in Node.js. The environment holds the agents and answers questions about where they are; the scheduler calls each agent's `step()`; the agent moves itself, and `moveAgent` makes the space apply its boundary. In a clone, build first and import `./dist/index.es.js` in place of `@prayas_abhinav/agentjs-core`.

```javascript
import { MovingAgent, ContinuousSpace, RandomScheduler } from '@prayas_abhinav/agentjs-core';

class Walker extends MovingAgent {
  constructor(id, space) {
    super(id, {}, { x: 250, y: 250 }, { maxSpeed: 2 });
    this.space = space;
  }

  step() {
    this.wander(1);                            // a push in a random direction
    super.step();                              // apply friction and the top speed, then move
    this.space.moveAgent(this, this.position); // the space wraps the walker at the edges
  }
}

const space = new ContinuousSpace({
  width: 500,
  height: 500,
  boundaryType: 'periodic',
  enableSpatialIndex: true,
  maxObjectsPerNode: 10,
  maxTreeDepth: 6,
});
const scheduler = new RandomScheduler();

for (let i = 0; i < 100; i++) {
  const walker = new Walker(`walker-${i}`, space);
  space.addAgent(walker);
  scheduler.addAgent(walker);
}

for (let step = 0; step < 200; step++) scheduler.step();

const away = space.getAllAgents().filter((walker) => space.distance(walker.position, { x: 250, y: 250 }) > 50);
console.log(`after ${scheduler.getCurrentStep()} steps, ${away.length} of ${space.getAgentCount()} walkers are more than 50 from the start`);
```

The same model, drawn with p5.js, is the first of the [live examples](https://prayasabhinav.github.io/AgentJS/).

## 🧩 taali: making a model with no code

taali is the builder that comes with AgentJS, for people who do not write code. You drag one block into each of eleven slots (the space, its edges, the kinds of agent, whom each one notices, how it moves, how agents are linked, the rule, the order of turns, what you watch, when it stops, and whether a run can be repeated exactly), set the numbers with sliders, and watch the model run. It saves the model as JSON or YAML, as a web page that runs offline, or as plain AgentJS JavaScript with a note on every part saying which block it came from.

- Online: https://taali.syntax.prayasabhinav.net
- On your own computer, with no network, from this package: `npx -p @prayas_abhinav/agentjs-core taali`
- Its source is in `taali/` in this repository; the eleven slots are the agent-based model (ABM) syntax, `taali/abm-syntax.json`, also shown at https://syntax.prayasabhinav.net/agent-based-model/

The name is from *taali ek haath se nahi bajti*, a clap does not ring from one hand.

## 📚 Use Cases

### Educational Simulations
Create interactive lessons about complex systems:
- **Population Dynamics** - Model growth, competition and spread
- **Disease Spread** - Simulate epidemics and intervention strategies
- **Traffic Flow** - Demonstrate emergence in transportation systems
- **Economic Markets** - Show supply/demand, market dynamics

### Social Impact Games
Build games that explore social issues:
- **Network Effects** - Model social influence and information spread
- **Resource Management** - Simulate tragedy of the commons scenarios
- **Community Building** - Explore cooperation vs. competition dynamics
- **System Intervention** - Test policies and their cascading effects

### Research & Analysis
Conduct computational experiments:
- **Behavioral Studies** - Test hypotheses about agent interactions
- **Policy Testing** - Evaluate intervention strategies
- **Pattern Discovery** - Identify emergent phenomena
- **Data Generation** - Create synthetic datasets for ML training

### Interactive Art
Create generative and responsive experiences:
- **Collective Motion** - Beautiful emergent patterns
- **Particle Systems** - Dynamic visual effects
- **Generative Landscapes** - Evolving virtual worlds
- **Interactive Installations** - Responsive to user input

## 💻 Detailed Usage

### Creating Custom Agents

```javascript
import { MovingAgent, NetworkAgent } from '@prayas_abhinav/agentjs-core';

// An agent that moves: forces push it, and step() applies friction, the top speed and the move
class Seeker extends MovingAgent {
  constructor(id, marker) {
    super(id, { energy: 100 }, { x: 0, y: 0 }, { maxSpeed: 3 });
    this.marker = marker;
  }

  step() {
    if (this.distanceTo(this.marker) < 200) {
      this.moveToward(this.marker, 0.5);   // add a force towards the marker
    } else {
      this.wander(0.4);                    // add a force in a random direction
    }
    this.setProperty('energy', this.getProperty('energy') - 1);
    super.step();                          // friction, top speed, then the move
  }
}

const seeker = new Seeker('seeker-1', { x: 100, y: 50 });
for (let i = 0; i < 100; i++) seeker.step();
console.log(`seeker is at ${seeker.position.x.toFixed(0)}, ${seeker.position.y.toFixed(0)} with energy ${seeker.getProperty('energy')}`);

// An agent with connections: connect() links it to another agent, getNeighbors() returns the agents it is linked to
class Talker extends NetworkAgent {
  constructor(id, opinion) {
    super(id, { opinion });
  }

  step() {
    const neighbours = this.getNeighbors();
    if (neighbours.length === 0) return;
    const average = neighbours.reduce((sum, agent) => sum + agent.getProperty('opinion'), 0) / neighbours.length;
    this.setProperty('opinion', this.getProperty('opinion') * 0.9 + average * 0.1);
  }
}

const a = new Talker('a', 0);
const b = new Talker('b', 1);
a.connect(b, 'friend', 0.8);
for (let i = 0; i < 10; i++) a.step();
console.log(`a's opinion is now ${a.getProperty('opinion').toFixed(3)}; a has ${a.getConnectionCount()} connection`);
```

`MovingAgent` moves by forces: `addForce`, `moveToward`, `moveAway` and `wander` add to its velocity, and `step()` applies friction and the top speed and moves it. Agents that are in an environment should call `environment.moveAgent(agent, agent.position)` after `super.step()`, so the environment applies its boundary and updates its index. To ask the environment who is near, use `environment.findNeighbors(position, radius, { filterFn })`, which returns `{ items }`.

### Visualization with p5.js

```javascript
import { Visualizer } from '@prayas_abhinav/agentjs-core';

// p5 must be loaded as a global (a script tag, or window.p5 = p5); the Visualizer creates the sketch itself.
const visualizer = new Visualizer({
  canvas: { width: 800, height: 600, background: 240 },
  agents: { defaultSize: 6, minSize: 3, maxSize: 12, colorProperty: 'energy' },  // colour agents by their 'energy' property
});

visualizer.setEnvironment(space);                                                       // the ContinuousSpace or Grid2D agents are in
visualizer.setAgents(new Map(space.getAllAgents().map((agent) => [agent.id, agent])));  // agents, by id
visualizer.initialize(document.getElementById('sketch'));                               // creates the canvas inside this element

// Step your model on your own timer or loop; the Visualizer draws what it finds.
// visualizer.setNetworkManager(network) draws connections; visualizer.toggleHeatMapLayer('density') and
// visualizer.toggleAgentTrails(true) switch on the heat map and trails; visualizer.getCameraState() and
// visualizer.setCameraState({ x, y, zoom }) move the camera.
```

`Visualizer` owns its camera, trails, heat maps and particle effects (`getHeatMapSystem()`, `getTrailSystem()`, `getParticleSystem()`, `getAnimationEngine()`). `Camera` and `HeatMapSystem` can also be made alone: `new Camera(config)` takes an optional configuration object, not a sketch, and `new HeatMapSystem()` takes no arguments. The [live examples](https://prayasabhinav.github.io/AgentJS/) instead draw with p5.js directly, in instance mode, reading the model each frame.

### Machine Learning Integration

An `MLAgent` asks a behaviour model what to do each step and runs the action it returns. A behaviour model is any object with these five methods; `ModelRegistry.getInstance().registerModel(name, path)` loads a TensorFlow.js model file into one.

```javascript
import { MLAgent } from '@prayas_abhinav/agentjs-core';

// Any object with these five methods is a behaviour model. This one always answers "move right".
const alwaysRight = {
  async predict(state) {
    return { type: 'MOVE', parameters: { dx: 5, dy: 0 }, confidence: 1 };
  },
  async load() {},
  getRequiredInputs: () => ['energy'],
  getOutputActions: () => ['MOVE'],
  dispose() {},
};

const agent = new MLAgent('thinker', { energy: 50 });
await agent.loadBehaviorModel(alwaysRight);
await agent.step();                       // the model is asked, and the action it returns is run
console.log(`x is now ${agent.position.x}`);
```

An action is `{ type, parameters }`, where `type` is `'MOVE'` (`dx`, `dy`), `'CHANGE_PROPERTY'` (`property` with either `delta` or `absolute`), `'INTERACT'` or `'CUSTOM'`. If the model throws, the agent runs a fallback action (a random move unless one is set).

### NSMnum: each agent type run by its own small model

An NSMnum, Narrow Small Model (numerating), said en-ess-em-num, is a small model that answers only with a number: the place of one action in a fixed list, or none. It writes no text and does not act: your code checks each answer and decides what runs. The method is called ungli ([repository](https://github.com/koherarchitecture/ungli)); the parts of an NSMnum are listed on its page on SYNTAX ([NSMnum syntax](https://syntax.prayasabhinav.net/nsmnum/)).

In AgentJS each agent type can have its own NSMnum. A table in your code gives each type a row: its NSMnum, its list of actions, and the action it takes when the answer is none (its "don't know").

```typescript
import { MLAgent, NSMnumTable, TensorFlowChooser } from '@prayas_abhinav/agentjs-core';
import type { AgentAction, MLAgentState } from '@prayas_abhinav/agentjs-core';

class Reader extends MLAgent {}
class Walker extends MLAgent {}

const actions: AgentAction[] = [
  { type: 'MOVE', parameters: { dx: 1, dy: 0 } },    // place 0: right
  { type: 'MOVE', parameters: { dx: -1, dy: 0 } },   // place 1: left
];
const wait: AgentAction = { type: 'CHANGE_PROPERTY', parameters: { property: 'waiting', absolute: 1 } };
const encode = (state: MLAgentState) => [state.properties.energy ?? 0];   // turns a state into the numbers the model reads

// an untrained chooser answers almost at random; train it on your keys (below)
const readerChooser = new TensorFlowChooser(TensorFlowChooser.create(1, actions.length), encode, 0.6);
const walkerChooser = new TensorFlowChooser(TensorFlowChooser.create(1, actions.length), encode, 0.6);

const table = new NSMnumTable([
  { agentType: Reader, model: readerChooser, actions, none: wait },
  { agentType: Walker, model: walkerChooser, actions, none: wait,
    allowed: (state, place) => state.position.x > 0 || place === 0 },   // at x ≤ 0, only place 0 (right) is allowed
]);
const readers = [new Reader(), new Reader()], walkers = [new Walker()];
const uncovered = await table.assign([...readers, ...walkers]);   // agents no row covers come back to you
```

In code, places count from 0: `actions[0]` is place 0. An answer counts as none when it is not a whole number from 0 to `actions.length - 1`, when `allowed` returns false, or when the model throws; on none, the agent runs the row's `none` action. Rows match with `instanceof`, and the first row an agent matches is its row, so put subclasses before the classes they extend.

`TensorFlowChooser.create(inputs, actions.length)` makes a small TensorFlow.js model with one output per action and a last one for none; `new TensorFlowChooser(model, encode, threshold)` wraps it as an NSMnum. An answer whose highest output (a softmax probability) is below the threshold counts as none; with a threshold of 0, the default, no answer is refused this way. Choose the threshold by checking the chooser's answers on keyed situations you left out of training.

**The table in JSON.** Rows can be written in a JSON file of your own, under `nsmnum`, and then match agents by their `kind` property instead of by class:

```json
{
  "nsmnum": [
    {
      "kind": "literal",
      "model": "models/literal/model.json",
      "reads": ["distance", "concreteness"],
      "actions": [
        { "type": "MOVE", "parameters": { "dx": 1, "dy": 0 } },
        { "type": "MOVE", "parameters": { "dx": -1, "dy": 0 } }
      ],
      "none": { "type": "CHANGE_PROPERTY", "parameters": { "property": "waiting", "absolute": 1 } },
      "threshold": 0.6
    }
  ]
}
```

```typescript
import fs from 'node:fs';
import { tableFromJSON } from '@prayas_abhinav/agentjs-core';

const config = JSON.parse(fs.readFileSync('settings.json', 'utf8'));
const table = await tableFromJSON(config.nsmnum);   // a browser fetches each model file
await table.assign(agents);                         // agents with properties like { kind: 'literal', distance: 0.2, concreteness: 0.8 }
```

`reads` names the numeric properties the model reads, in order; an agent missing one of them gets none. Every row is checked before anything loads, and each model must read as many numbers as `reads` names and give one output per action plus one for none; otherwise the table is not built and the error names the row. A row that needs an `allowed` check must be written in code, not JSON.

A model file is a trained chooser saved with TensorFlow.js: `await chooser.model.save('downloads://literal')` in a browser, or, in Node with `@tensorflow/tfjs-node` installed, `await chooser.model.save('file://models/literal')` and the loader `(path) => tf.loadLayersModel('file://' + path)` as `tableFromJSON`'s second argument. To key and train for a JSON row, write the `encode` it uses: its `reads`, in order, `(state) => row.reads.map((name) => state.properties[name])`.

**Train an NSMnum on your keys and nothing else.** A key is your answer for one situation: the number of the action you would have the agent take, or 0 for none. You give keys on a blind sheet, which shows each situation with no model's answer on it. The package ships no keys: you key your own, and the keys stay in a file on your machine.

These steps use `keyingItems`, `readKeys` and `keyedRows` from `@prayas_abhinav/agentjs-core`, and Node's `fs`. Each agent type has its own NSMnum, so keep its situations, its sheet, its keys file and its training apart from every other type's.

1. During a run, after each step, keep situations for the type: ``{ id: `${agent.id}-${step}`, state: agent.getCurrentState() }``. Each id must be unique: the keyer skips an id it has seen, and `readKeys` keeps only the latest key for it.
2. Write the sheet: `fs.writeFileSync('sheet.json', JSON.stringify(keyingItems(situations, ['right', 'left'])))`. Each item shows the agent's position, each of its numeric properties (except the four MLAgent keeps about its own model: `mlEnabled`, `predictionConfidence`, `fallbackMode`, `errorRate`) and its number of neighbours, then the actions numbered from 1, with 0 for none.
3. Key it in a terminal:

```bash
npx agentjs-key sheet.json my.keys.jsonl
```

   Type the number of the action you would choose, 0 for none, s to skip, q to stop. Run it again later and it shows only the situations not yet keyed, skipped ones included. If your project is in git, add `*.keys.jsonl` to its `.gitignore`.
4. Read the keys back and train:

```typescript
const { keys, unread } = readKeys(fs.readFileSync('my.keys.jsonl', 'utf8'), actions.length);
await readerChooser.train(keyedRows(situations, keys, encode), actions.length);
```

**Trained weights, saved and put back** (after 1.3.0). `TensorFlowChooser.create(inputs, actions, seed)` makes the same starting weights from the same seed, `train(rows, actions, epochs, seed)` with a seed gives the same weights from the same rows, `chooser.getWeights()` returns the weights as plain numbers (to put in a JSON file) and `chooser.setWeights(weights)` puts them back; `await chooser.answers(listOfFeatureLists)` gives the place each would be answered with, the last place meaning none. In a `runModel` config, a rule of *a small model chooses* may carry `weights`, and `model.situations()` lists what its small model reads for each agent it covers. taali uses these to train the model on a student's keys inside its page and will not export a model whose small model the keys have not trained (see `taali/app/keying.js`).

On the sheet, actions are numbered from 1 and 0 means none; `readKeys` turns them into places counted from 0. A key outside the list is not used, and its item's id comes back in `unread`. `keyedRows` needs the same situations you wrote the sheet from; if you key in a later session, save each `id` with `encode(state)` beside the sheet and pass `{ id, features, place }` rows to `train` yourself. Train an NSMnum only on keys, never on its own answers or on a run's outcomes.

`test-nsmnum.mjs` checks this behaviour against the built package; after `npm run build`, `npm test` runs it.

### Models as plain objects

`runModel(config)` builds a running agent-based model from a plain object, so a model can be written as JSON or YAML, or put together by a tool, without writing model code (since 1.2.0). The keys are the element types of the agent-based model syntax (space, edges, kinds of agent, noticing, moving, connections, rule, turns, watching, ending, chance), and each section's `element` names one of that type's elements, with the numbers it needs beside it.

```javascript
import { runModel } from '@prayas_abhinav/agentjs-core';

const model = runModel({
  space: { element: 'an open plane', width: 600, height: 400 },
  edges: { element: 'wrap round' },
  'kinds of agent': { element: 'one kind', kinds: [{ name: 'walker', count: 140 }] },
  noticing: { element: 'anyone within a distance', distance: 32 },
  moving: { walker: { element: 'wanders' } },
  rule: [],
  chance: { element: 'the same each run', seed: 1 },
});
for (let i = 0; i < 50; i++) model.step();
console.log(model.metrics(), model.state().agents.length);
```

The handle has `step()`, `reset()`, `state()`, `metrics()` and `neighbours(id)`. The elements, their numbers and their defaults are in [docs/guide/config.html](docs/guide/config.html). A config that names something the syntax does not have, or a combination that cannot work, is refused before anything runs, naming what is wrong. `seedRandom(seed)` and `random()` are exported: with a seed, everything AgentJS decides by chance comes from one small seeded generator, so two runs from one seed come out the same. A rule of *a small model chooses* makes an untrained `TensorFlowChooser`, whose answers come from random weights and mean nothing; a real one is trained on the keys of the person it works for.

### Settings

`ConfigurationManager` holds a model's settings: numbers with limits, presets, and a JSON form you can save and load. It does not build a simulation from them; your code reads the settings and builds the model.

```javascript
import { ConfigurationManager } from '@prayas_abhinav/agentjs-core';

const config = new ConfigurationManager();
config.on('config:validation-error', (message) => console.log('refused:', message));

config.setParameter('agents.initialCount', 80);             // true: it is a number from 1 to 1000
config.setParameter('agents.initialCount', 5000);           // false: out of range, and 'config:validation-error' is emitted
config.updateConfig({ environment: { width: 1000 } });      // merge a partial configuration

console.log(config.getParameter('agents.initialCount'), config.getParameter('environment.width'));
console.log(config.getAvailablePresets());                  // [ 'educational', 'performance', 'research' ]
config.loadPreset('research');

const saved = config.exportConfig('json');                  // a JSON string
const again = new ConfigurationManager();
again.importConfig(saved, 'json');                          // true when the string is valid
console.log(again.getParameter('agents.initialCount') === config.getParameter('agents.initialCount'));
```

The sections of a configuration are `simulation`, `agents`, `environment`, `network`, `visualization`, `dataCollection` and `export`. `getParameterDefinition(key)` and `getParametersByCategory()` give each known parameter's type, range and description, for building a settings panel.

### Parameter Sweeps

`ParameterTuner` exists, but it does not run your model: the step that should run a simulation for each setting is a placeholder that waits 100 milliseconds. A parameter sweep is a loop around a function that builds and runs a fresh model for each value:

```javascript
import { MovingAgent, ContinuousSpace, RandomScheduler } from '@prayas_abhinav/agentjs-core';

// A parameter sweep is a loop: build a fresh model for each value, run it, and record what you measure
function run(maxSpeed) {
  const space = new ContinuousSpace({ width: 500, height: 500, boundaryType: 'periodic', enableSpatialIndex: true, maxObjectsPerNode: 10, maxTreeDepth: 6 });
  const scheduler = new RandomScheduler(42);               // a seed makes a run repeatable
  for (let i = 0; i < 50; i++) {
    const walker = new MovingAgent(`walker-${i}`, {}, { x: 250, y: 250 }, { maxSpeed });
    space.addAgent(walker);
    scheduler.addAgent(walker);
  }
  for (let step = 0; step < 100; step++) {
    for (const walker of space.getAllAgents()) walker.wander(1);
    scheduler.step();
    for (const walker of space.getAllAgents()) space.moveAgent(walker, walker.position);
  }
  const far = space.getAllAgents().reduce((sum, walker) => sum + space.distance(walker.position, { x: 250, y: 250 }), 0);
  return far / space.getAgentCount();
}

for (const maxSpeed of [1, 2, 3, 4]) console.log(`maxSpeed ${maxSpeed}: mean distance from the start ${run(maxSpeed).toFixed(1)}`);
```

### Data Collection & Analysis

`DataCollector`, `StatisticsEngine` and `ExportManager` are built around a `Simulation` class that the package does not export, and `DataCollector` collects only when that object tells it a step has completed, so they cannot be driven from the exports alone. Collect the numbers you want in your own loop. `TrajectoryExporter` needs only an `AgentManager`:

```javascript
import { AgentManager, MovingAgent, TrajectoryExporter } from '@prayas_abhinav/agentjs-core';

const manager = new AgentManager();
for (let i = 0; i < 5; i++) manager.addAgent(new MovingAgent(`agent-${i}`, { energy: 100 }, { x: i * 10, y: 0 }));

const exporter = new TrajectoryExporter({ fields: ['energy'], sampleRate: 1 });
const energy = [];                                         // your own numbers, collected in your own loop

for (let step = 0; step < 20; step++) {
  for (const agent of manager.getAllAgents()) agent.wander(1);
  manager.stepAll();                                       // calls step() on every active agent
  exporter.recordTrajectoryStep(manager, step);
  energy.push(manager.getAllAgents().reduce((sum, agent) => sum + agent.getProperty('energy'), 0) / manager.getAgentCount());
}

const csv = exporter.exportTrajectoriesCSV();              // a string: write it to a file yourself
console.log(csv.split('\n').slice(0, 3).join('\n'));
console.log(`${csv.split('\n').length - 1} rows; mean energy at the end ${energy[energy.length - 1]}`);
```

## 📖 Documentation

### Core Concepts

- **Agents**: Autonomous entities with properties and behaviors
- **Environment**: Spatial context where agents exist and interact
- **Scheduler**: Controls agent activation order (random, sequential, etc.)
- **AgentManager**: A store of agents with queries and bulk add and remove (`stepAll()` steps them, but it knows nothing about environments or schedulers)
- **Behaviors**: Reusable action patterns (via behavior trees)
- **Networks**: Agent relationships and social connections
- **Visualization**: Real-time rendering of agent states and interactions
- **Settings**: Checked settings with presets, saved as JSON (`ConfigurationManager`)

### API Reference

Full API documentation, generated from the source, is at https://prayasabhinav.github.io/AgentJS/api/. A guide and live examples are at https://prayasabhinav.github.io/AgentJS/. To rebuild the API pages: `npm run docs`.

## 🛠️ Development

### Setup

```bash
# Clone the repository
git clone https://github.com/prayasabhinav/AgentJS.git
cd AgentJS

# Install dependencies
npm install

# Run development server
npm run dev

# Run tests (after npm run build; they use the built package)
npm test

# Build for production
npm run build
```

### Project Structure

```
src/
├── core/           # Agents, environments, schedulers, networks, behaviour trees
│   ├── agents/
│   ├── environment/
│   ├── scheduling/
│   ├── interactions/
│   ├── network/
│   ├── behaviors/
│   └── performance/
├── analysis/       # Data collection, statistics and export
├── controls/       # Control panel and parameter manager (not exported by the package)
├── ml/             # Machine learning and NSMnum
├── model/          # runModel: a model built from a plain object
├── performance/    # Object pooling and viewport culling
├── types/          # Shared types
├── utils/          # Configuration, parameter tuning, maths
└── visualization/  # p5.js rendering components
docs/               # The site: examples, guide, API reference
examples/           # Demos and notes (see examples/README.md)
```

## 🤝 Contributing

Contributions are welcome. To report a problem or suggest a change, open an issue or a pull request at https://github.com/prayasabhinav/AgentJS.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📚 Examples

Live examples, each with its explanation and full source, are at https://prayasabhinav.github.io/AgentJS/: walkers in a continuous space, two kinds on a grid, opinions along connections, a behaviour tree, and NSMnum with untrained choosers. Their source is in `docs/examples/<name>/example.js`.

The `/examples` directory holds older demos and notes: `foundation-features-demo.ts`, `ml-enhanced-simulation.ts`, `ml-models/`, `week5-working-demo.html` and `week5-advanced-visualization-demo.html`. `examples/README.md` says what each does and which of them have known errors (`remaining_errors.txt`).

## 🚧 Roadmap

- [ ] WebGPU acceleration for massive simulations
- [ ] 3D visualization with Three.js
- [ ] Network analysis toolkit
- [ ] Visual programming interface
- [ ] Cloud simulation runner
- [ ] Python bindings
- [ ] Unity integration

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details

## 🙏 Acknowledgments

- Built with [p5.js](https://p5js.org/) for visualization
- ML features powered by [TensorFlow.js](https://www.tensorflow.org/js)
- Inspired by [NetLogo](https://ccl.northwestern.edu/netlogo/) and [Mesa](https://mesa.readthedocs.io/)

## 📮 Contact

- Issues: [GitHub Issues](https://github.com/prayasabhinav/AgentJS/issues)
- Email: me@prayas.in

---

**AgentJS Core** - Empowering developers to model complex systems and create impactful simulations 🚀
