import { describe, expect, it } from "vitest";
import { edges, neighbors, nodes, START_NODE, TARGET_NODE } from "./graphData";
import { generateBfsSteps } from "./bfs";
import { generateDfsSteps } from "./dfs";
import { generateDijkstraSteps } from "./dijkstra";

const ids = nodes.map((n) => n.id);

/** Independent reference: Bellman-Ford shortest weighted distances. */
function bellmanFord(): Record<string, number> {
  const dist: Record<string, number> = Object.fromEntries(ids.map((id) => [id, Infinity]));
  dist[START_NODE] = 0;
  for (let i = 0; i < ids.length - 1; i++) {
    for (const e of edges) {
      if (dist[e.from] + e.weight < dist[e.to]) dist[e.to] = dist[e.from] + e.weight;
    }
  }
  return dist;
}

/** Independent reference: fewest-edges distance via repeated relaxation with unit weights. */
function hopCounts(): Record<string, number> {
  const dist: Record<string, number> = Object.fromEntries(ids.map((id) => [id, Infinity]));
  dist[START_NODE] = 0;
  for (let i = 0; i < ids.length - 1; i++) {
    for (const e of edges) {
      if (dist[e.from] + 1 < dist[e.to]) dist[e.to] = dist[e.from] + 1;
    }
  }
  return dist;
}

function pathIsValid(path: string[]): boolean {
  for (let i = 0; i < path.length - 1; i++) {
    if (!neighbors(path[i]).some((e) => e.to === path[i + 1])) return false;
  }
  return true;
}

function pathWeight(path: string[]): number {
  let total = 0;
  for (let i = 0; i < path.length - 1; i++) {
    total += neighbors(path[i]).find((e) => e.to === path[i + 1])!.weight;
  }
  return total;
}

describe("BFS", () => {
  const steps = generateBfsSteps();
  const last = steps.at(-1)!;

  it("visits every reachable node exactly once", () => {
    const reachable = ids.filter((id) => hopCounts()[id] < Infinity);
    expect([...last.visited].sort()).toEqual([...reachable].sort());
    expect(new Set(last.visited).size).toBe(last.visited.length);
  });

  it("computes fewest-edge distances", () => {
    expect(last.distances).toEqual(hopCounts());
  });

  it("returns a valid start-to-target path with the minimum number of edges", () => {
    const path = last.path!;
    expect(path[0]).toBe(START_NODE);
    expect(path.at(-1)).toBe(TARGET_NODE);
    expect(pathIsValid(path)).toBe(true);
    expect(path.length - 1).toBe(hopCounts()[TARGET_NODE]);
  });

  it("ends with an empty queue", () => {
    expect(last.frontier).toEqual([]);
  });
});

describe("DFS", () => {
  const steps = generateDfsSteps();
  const last = steps.at(-1)!;

  it("visits every reachable node exactly once", () => {
    const reachable = ids.filter((id) => hopCounts()[id] < Infinity);
    expect([...last.visited].sort()).toEqual([...reachable].sort());
    expect(new Set(last.visited).size).toBe(last.visited.length);
  });

  it("visits neighbors depth-first (each new node is a neighbor of something on the stack)", () => {
    for (let i = 1; i < steps.length; i++) {
      const prev = steps[i - 1];
      const curr = steps[i];
      const added = curr.visited.filter((v) => !prev.visited.includes(v));
      for (const node of added) {
        if (node === START_NODE) continue;
        // the node must be reachable by one edge from the top of the previous stack
        const top = prev.frontier.at(-1)!;
        expect(neighbors(top).some((e) => e.to === node)).toBe(true);
      }
    }
  });

  it("returns a valid start-to-target path", () => {
    const path = last.path!;
    expect(path[0]).toBe(START_NODE);
    expect(path.at(-1)).toBe(TARGET_NODE);
    expect(pathIsValid(path)).toBe(true);
  });

  it("ends with an empty recursion stack", () => {
    expect(last.frontier).toEqual([]);
  });
});

describe("Dijkstra", () => {
  const steps = generateDijkstraSteps();
  const last = steps.at(-1)!;

  it("matches Bellman-Ford shortest distances", () => {
    expect(last.distances).toEqual(bellmanFord());
  });

  it("returns a valid path whose weight equals the shortest distance", () => {
    const path = last.path!;
    expect(path[0]).toBe(START_NODE);
    expect(path.at(-1)).toBe(TARGET_NODE);
    expect(pathIsValid(path)).toBe(true);
    expect(pathWeight(path)).toBe(bellmanFord()[TARGET_NODE]);
  });

  it("settles nodes in non-decreasing distance order", () => {
    const final = last.distances;
    const order = last.visited.map((id) => final[id]);
    expect(order).toEqual([...order].sort((a, b) => a - b));
  });

  it("never increases a distance between steps", () => {
    for (let i = 1; i < steps.length; i++) {
      for (const id of ids) {
        expect(steps[i].distances[id]).toBeLessThanOrEqual(steps[i - 1].distances[id]);
      }
    }
  });
});
