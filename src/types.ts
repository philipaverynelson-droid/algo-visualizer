export interface SortStep {
  array: number[];
  compare?: [number, number];
  swap?: [number, number];
  sorted: number[];
  pivot?: number;
  description: string;
}

export interface GraphNode {
  id: string;
  x: number;
  y: number;
}

export interface GraphEdge {
  from: string;
  to: string;
  weight: number;
}

export interface GraphStep {
  visited: string[];
  frontier: string[];
  current?: string;
  distances: Record<string, number>;
  path?: string[];
  description: string;
}

export interface DPStep {
  table: (number | null)[][];
  current?: [number, number];
  chosen?: [number, number][];
  description: string;
}

export type TreeNodeStatus = "active" | "pruned" | "solution" | "dead" | "settled";

export interface TreeNode {
  id: string;
  label: string;
  parentId?: string;
  status: TreeNodeStatus;
}

export interface NPCStep {
  nodes: TreeNode[];
  activeId?: string;
  description: string;
}

export interface TSPStep {
  route: string[];
  cost: number;
  bestRoute: string[];
  bestCost: number;
  isNewBest: boolean;
  description: string;
}
