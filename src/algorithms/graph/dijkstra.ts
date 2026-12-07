import type { GraphStep } from "../../types";
import { neighbors, nodes, START_NODE, TARGET_NODE } from "./graphData";

export function generateDijkstraSteps(): GraphStep[] {
  const steps: GraphStep[] = [];
  const visited: string[] = [];
  const distances: Record<string, number> = {};
  const parent: Record<string, string | undefined> = {};
  nodes.forEach((n) => (distances[n.id] = Infinity));
  distances[START_NODE] = 0;

  const unvisited = new Set(nodes.map((n) => n.id));

  const pushStep = (opts: Partial<GraphStep>, description: string) => {
    steps.push({
      visited: [...visited],
      frontier: [...unvisited],
      distances: { ...distances },
      description,
      ...opts,
    });
  };

  pushStep({ current: START_NODE }, `Start Dijkstra at node ${START_NODE} with distance 0.`);

  while (unvisited.size > 0) {
    let current: string | null = null;
    let best = Infinity;
    for (const id of unvisited) {
      if (distances[id] < best) {
        best = distances[id];
        current = id;
      }
    }
    if (current === null || best === Infinity) break;

    unvisited.delete(current);
    visited.push(current);
    pushStep({ current }, `Visit node ${current} (shortest known distance so far: ${distances[current]}).`);

    for (const edge of neighbors(current)) {
      if (!unvisited.has(edge.to)) continue;
      const newDist = distances[current] + edge.weight;
      pushStep(
        { current },
        `Checking edge ${current} -> ${edge.to} (weight ${edge.weight}): candidate distance ${newDist} vs current ${distances[edge.to] === Infinity ? "∞" : distances[edge.to]}.`
      );
      if (newDist < distances[edge.to]) {
        distances[edge.to] = newDist;
        parent[edge.to] = current;
        pushStep({ current }, `Updating distance to ${edge.to} = ${newDist}.`);
      }
    }
  }

  const path: string[] = [];
  let cur: string | undefined = TARGET_NODE;
  while (cur) {
    path.unshift(cur);
    cur = parent[cur];
  }
  pushStep(
    { path },
    `Dijkstra complete. Shortest weighted path to ${TARGET_NODE}: ${path.join(" -> ")} (total distance ${distances[TARGET_NODE]}).`
  );
  return steps;
}
