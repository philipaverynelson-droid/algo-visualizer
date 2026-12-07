# Algorithm Visualizer

An interactive, step-by-step visualizer for classic algorithms across four areas of computer science: sorting, graph traversal, dynamic programming, and NP-completeness. Built with React + TypeScript, fully client-side.

Every algorithm runs as a pre-computed sequence of steps, played back through a shared set of controls (play/pause, step forward/back, scrub, speed) — so you can watch an algorithm run in real time or rewind to inspect any single step.

## Features

### Sorting
Quicksort and Merge Sort animated over a bar chart, with live highlighting of comparisons, swaps, pivots, and sorted regions.

![Sorting visualization](docs/screenshots/sorting.jpg)

### Graph Traversal
BFS and Dijkstra's algorithm on a weighted graph, showing the frontier, visited nodes, running distances, and the final shortest path.

![Graph traversal visualization](docs/screenshots/graph.jpg)

### Dynamic Programming — 0/1 Knapsack
Watch the DP table fill in cell by cell, with the final optimal item selection highlighted.

![Dynamic programming visualization](docs/screenshots/dp.jpg)

### NP-Completeness — Subset Sum (Brute Force)
A recursion-tree visualization of brute-force subset sum, showing the search space branch exponentially (include/exclude at every step) — a concrete, visual illustration of why NP-complete problems don't have known polynomial-time solutions.

![NP-completeness visualization](docs/screenshots/npc.jpg)

## Tech stack

- React + TypeScript
- Vite
- No backend — every algorithm's step sequence is generated client-side and played back in the browser

## Running locally

```bash
npm install
npm run dev
```

## Project structure

```
src/
  algorithms/     # step-generator logic per category (sorting, graph, dp, npc)
  components/     # visualizers (ArrayBars, GraphCanvas, DPTable, TreeView) + shared Controls
  pages/           # one page per category, wiring an algorithm to its visualizer
  usePlayback.ts   # shared play/pause/step/scrub/speed engine
```

Each algorithm module exposes a `generate*Steps()` function that returns an array of step snapshots; pages feed those steps into `usePlayback` and render the current step with the matching visualizer component. Adding a new algorithm to an existing category means writing a new step generator — the playback engine and visualizer are reused as-is.
