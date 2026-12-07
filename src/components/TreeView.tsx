import { useMemo } from "react";
import type { TreeNode } from "../types";

interface Positioned extends TreeNode {
  x: number;
  y: number;
}

const LEAF_SPACING = 64;
const DEPTH_SPACING = 70;
const MARGIN = 40;

function layout(fullTree: TreeNode[]): Map<string, Positioned> {
  const children = new Map<string, string[]>();
  for (const n of fullTree) {
    if (n.parentId) {
      children.set(n.parentId, [...(children.get(n.parentId) ?? []), n.id]);
    }
  }
  const depth = new Map<string, number>();
  for (const n of fullTree) {
    depth.set(n.id, n.parentId ? (depth.get(n.parentId) ?? 0) + 1 : 0);
  }

  let leafCounter = 0;
  const x = new Map<string, number>();
  function assignX(id: string): number {
    const kids = children.get(id) ?? [];
    if (kids.length === 0) {
      const pos = leafCounter++;
      x.set(id, pos);
      return pos;
    }
    const childXs = kids.map(assignX);
    const avg = childXs.reduce((a, b) => a + b, 0) / childXs.length;
    x.set(id, avg);
    return avg;
  }
  const roots = fullTree.filter((n) => !n.parentId);
  roots.forEach((r) => assignX(r.id));

  const result = new Map<string, Positioned>();
  for (const n of fullTree) {
    result.set(n.id, {
      ...n,
      x: MARGIN + (x.get(n.id) ?? 0) * LEAF_SPACING,
      y: MARGIN + (depth.get(n.id) ?? 0) * DEPTH_SPACING,
    });
  }
  return result;
}

export function TreeView({
  fullTree,
  visibleNodes,
  activeId,
}: {
  fullTree: TreeNode[];
  visibleNodes: TreeNode[];
  activeId?: string;
}) {
  const positions = useMemo(() => layout(fullTree), [fullTree]);
  const visibleIds = new Set(visibleNodes.map((n) => n.id));
  const statusById = new Map(visibleNodes.map((n) => [n.id, n.status]));

  const width = Math.max(560, (Math.max(...Array.from(positions.values()).map((p) => p.x)) || 0) + MARGIN);
  const height = (Math.max(...Array.from(positions.values()).map((p) => p.y)) || 0) + MARGIN + 30;

  const edgesEls = [];
  for (const n of fullTree) {
    if (!n.parentId || !visibleIds.has(n.id)) continue;
    const parent = positions.get(n.parentId);
    const child = positions.get(n.id);
    if (!parent || !child) continue;
    edgesEls.push(
      <line key={`e-${n.id}`} x1={parent.x} y1={parent.y} x2={child.x} y2={child.y} className="tree-edge" />
    );
  }

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="tree-canvas">
      {edgesEls}
      {fullTree
        .filter((n) => visibleIds.has(n.id))
        .map((n) => {
          const pos = positions.get(n.id)!;
          const status = statusById.get(n.id) ?? n.status;
          let className = `tree-node tree-node-${status}`;
          if (activeId === n.id) className += " tree-node-active-now";
          return (
            <g key={n.id}>
              <circle cx={pos.x} cy={pos.y} r={16} className={className} />
              <text x={pos.x} y={pos.y - 22} className="tree-node-label">
                {n.label}
              </text>
            </g>
          );
        })}
    </svg>
  );
}
