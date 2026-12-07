import type { GraphEdge, GraphNode } from "../../types";

export const nodes: GraphNode[] = [
  { id: "A", x: 60, y: 200 },
  { id: "B", x: 180, y: 80 },
  { id: "C", x: 180, y: 320 },
  { id: "D", x: 320, y: 80 },
  { id: "E", x: 320, y: 320 },
  { id: "F", x: 460, y: 200 },
];

export const edges: GraphEdge[] = [
  { from: "A", to: "B", weight: 4 },
  { from: "A", to: "C", weight: 2 },
  { from: "B", to: "D", weight: 5 },
  { from: "C", to: "B", weight: 1 },
  { from: "C", to: "E", weight: 8 },
  { from: "D", to: "F", weight: 3 },
  { from: "D", to: "E", weight: 2 },
  { from: "E", to: "F", weight: 6 },
];

export function neighbors(id: string): GraphEdge[] {
  return edges.filter((e) => e.from === id);
}

export const START_NODE = "A";
export const TARGET_NODE = "F";
