# Algorithm Visualizer

An interactive, step-by-step visualizer for classic algorithms across four areas of computer science: sorting, graph traversal, dynamic programming, and NP-completeness. Built with React + TypeScript, fully client-side.

**Live demo:** https://philipaverynelson-droid.github.io/algo-visualizer/

Every algorithm runs as a pre-computed sequence of steps, played back through a shared set of controls (play/pause, step forward/back, scrub, speed) — so you can watch an algorithm run in real time or rewind to inspect any single step.

## Features

### Sorting
Quicksort, Merge Sort, Heap Sort, Insertion Sort, and Bubble Sort animated over a bar chart, with live highlighting of comparisons, swaps, pivots, and sorted regions. Switch between them to compare how many steps each one takes on the same input.

![Sorting visualization](docs/screenshots/sorting.jpg)

### Graph Traversal
BFS, DFS, and Dijkstra's algorithm on a weighted directed graph, showing the frontier (queue, recursion stack, or unvisited set), visited nodes, running distances, and the final path to the target.

![Graph traversal visualization](docs/screenshots/graph.jpg)

### Dynamic Programming — 0/1 Knapsack
Watch the DP table fill in cell by cell, with the final optimal item selection highlighted.

![Dynamic programming visualization](docs/screenshots/dp.jpg)

### NP-Completeness — Subset Sum & Traveling Salesman (Brute Force)
- **Subset Sum:** a recursion-tree visualization of brute-force search, showing the search space branch exponentially (include/exclude at every step).
- **Traveling Salesman:** tries every possible tour through a set of cities, drawing each candidate route and tracking the best one found so far — (n−1)! routes for n cities.

Together they're a concrete, visual illustration of why NP-complete problems don't have known polynomial-time solutions.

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

## Testing

```bash
npm test          # run once
npm run test:watch
```

Every step generator is covered by [Vitest](https://vitest.dev) tests that check its final result against an independent reference implementation (e.g. Dijkstra vs. Bellman-Ford, knapsack and subset sum vs. exhaustive subset enumeration), plus invariants on the intermediate steps.

## Project structure

```
src/
  algorithms/     # step-generator logic + tests per category (sorting, graph, dp, npc)
  components/     # visualizers (ArrayBars, GraphCanvas, DPTable, TreeView, TSPView) + shared Controls
  pages/           # one page per category, wiring an algorithm to its visualizer
  usePlayback.ts   # shared play/pause/step/scrub/speed engine
```

Each algorithm module exposes a `generate*Steps()` function that returns an array of step snapshots; pages feed those steps into `usePlayback` and render the current step with the matching visualizer component. Adding a new algorithm to an existing category means writing a new step generator — the playback engine and visualizer are reused as-is.
