import type { GraphStep } from "../../types";
import { neighbors, nodes, START_NODE, TARGET_NODE } from "./graphData";

export function generateDfsSteps(): GraphStep[] {
  const steps: GraphStep[] = [];
  const visited: string[] = [];
  const parent: Record<string, string | undefined> = {};
  const distances: Record<string, number> = {};
  nodes.forEach((n) => (distances[n.id] = Infinity));
  distances[START_NODE] = 0;

  const stack: string[] = [];

  const pushStep = (opts: Partial<GraphStep>, description: string) => {
    steps.push({
      visited: [...visited],
      frontier: [...stack],
      distances: { ...distances },
      description,
      ...opts,
    });
  };

  function dfs(current: string) {
    visited.push(current);
    stack.push(current);
    pushStep({ current }, `Visit node ${current}, push to the recursion stack.`);

    for (const edge of neighbors(current)) {
      if (!visited.includes(edge.to)) {
        parent[edge.to] = current;
        distances[edge.to] = distances[current] + 1;
        pushStep({ current }, `Found unvisited neighbor ${edge.to} from ${current} — recurse into it.`);
        dfs(edge.to);
      }
    }

    stack.pop();
    pushStep({ current }, `No more unvisited neighbors from ${current} — backtrack.`);
  }

  pushStep({ current: START_NODE }, `Start DFS at node ${START_NODE}.`);
  dfs(START_NODE);

  const path: string[] = [];
  let cur: string | undefined = TARGET_NODE;
  while (cur) {
    path.unshift(cur);
    cur = parent[cur];
  }
  pushStep(
    { path, frontier: [] },
    path[0] === START_NODE
      ? `DFS complete. Path found to ${TARGET_NODE}: ${path.join(" -> ")}.`
      : `DFS complete. Node ${TARGET_NODE} was not reached from ${START_NODE} via this traversal order.`
  );
  return steps;
}
