# AgentJS examples

Live examples that run in the page, each with its explanation and full source, are on the site: https://prayasabhinav.github.io/AgentJS/. Their source is in this repository at `docs/examples/<name>/example.js` (walkers, grid, network, behaviour-tree, nsmnum). They run against the library built from this repository, and the files the pages show are the files they run.

This directory holds older demos and notes. They were written against an earlier API, and the checks below were run against version 1.1.0 on 30 November 2026, so read them as sketches and not as code to copy.

## Files

- `foundation-features-demo.ts` (502 lines): a demo of data export, enhanced metrics, controls, and performance tools. It imports `SimulationController`, `ControlPanel`, `ParameterManager`, `ParameterType`, `ViewportCuller` and `setupDefaultPools` from `../src/index`, which `src/index.ts` does not export, and `tsc` reports further type errors (for example `RandomScheduler` has no `clear`). It does not compile as it stands.
- `ml-enhanced-simulation.ts` (426 lines): examples of `MLAgent`, `ModelRegistry`, and the ML models. It calls methods that no longer exist (`MLAgent.setMLModel`, `MLAgent.getPredictionStats`, `ModelRegistry.registerCustomModel`) and passes arguments the current constructors do not accept. It does not compile as it stands.
- `ml-models/`: model and demo files, described in `ml-models/README.md`. `ml-models/integrations/mixed-model-simulation.ts` imports `../domain-specific/economic-modeling/StockTradingModel`, which is not in the repository, and `ml-models/domain-specific/bird-flocking/StarlingMurmurationModel.ts` imports `AgentState` from `src/ml/interfaces`, which exports `MLAgentState`. The HTML files in `ml-models/demos/` are browser pages.
- `week5-working-demo.html` and `week5-advanced-visualization-demo.html`: browser demos of the visualisation system. Both stop with a runtime error, recorded in `remaining_errors.txt`.
- `remaining_errors.txt`: the browser console output copied from those two pages. It records `Cannot read properties of undefined (reading 'forEach')` at line 301 of `week5-working-demo.html`, and `Cannot read properties of undefined (reading 'effects')` at line 368 of `week5-advanced-visualization-demo.html`, each thrown from `update` inside the p5 `draw` loop. It is a record of errors that were never fixed; nothing reads it.

## Running the TypeScript files

They import from `../src/index`, so they need a TypeScript runner that resolves that path, such as Vite or `tsx`. Run `npm ci` first. Given the errors above, expect to repair them before they run.

## Adding an example

The site's examples are the maintained ones. To add one, make `docs/examples/<name>/index.html` and `example.js` beside the existing ones, so the page runs and shows the same file, and link it from `docs/index.html`. To report a problem or propose a change, open an issue or a pull request at https://github.com/prayasabhinav/AgentJS.
