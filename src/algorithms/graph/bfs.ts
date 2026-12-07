import type { GraphStep } from "../../types";
import { neighbors, nodes, START_NODE, TARGET_NODE } from "./graphData";

export function generateBfsSteps(): GraphStep[] {
  const steps: GraphStep[] = [];
  const visited: string[] = [];
  const parent: Record<string, string | undefined> = {};
  const distances: Record<string, number> = {};
  nodes.forEach((n) => (distances[n.id] = Infinity));
  distances[START_NODE] = 0;

  const queue: string[] = [START_NODE];
  visited.push(START_NODE);

  const pushStep = (opts: Partial<GraphStep>, description: string) => {
    steps.push({
      visited: [...visited],
      frontier: [...queue],
      distances: { ...distances },
      description,
      ...opts,
    });
  };

  pushStep({ current: START_NODE }, `Start BFS at node ${START_NODE}.`);

  while (queue.length > 0) {
    const current = queue.shift()!;
    pushStep({ current }, `Dequeue node ${current}, explore its neighbors.`);
    for (const edge of neighbors(current)) {
      if (!visited.includes(edge.to)) {
        visited.push(edge.to);
        parent[edge.to] = current;
        distances[edge.to] = distances[current] + 1;
        queue.push(edge.to);
        pushStep({ current }, `Discovered node ${edge.to} via ${current}, add to queue.`);
      }
    }
  }

  const path: string[] = [];
  let cur: string | undefined = TARGET_NODE;
  while (cur) {
    path.unshift(cur);
    cur = parent[cur];
  }
  pushStep({ path }, `BFS complete. Shortest (fewest-edges) path to ${TARGET_NODE}: ${path.join(" -> ")}.`);
  return steps;
}
