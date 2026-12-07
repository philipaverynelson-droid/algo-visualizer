import type { GraphStep } from "../types";
import { edges, nodes } from "../algorithms/graph/graphData";

export function GraphCanvas({ step }: { step: GraphStep }) {
  const pathEdges = new Set<string>();
  if (step.path) {
    for (let i = 0; i < step.path.length - 1; i++) {
      pathEdges.add(`${step.path[i]}-${step.path[i + 1]}`);
    }
  }

  return (
    <svg viewBox="0 0 520 400" className="graph-canvas">
      {edges.map((edge) => {
        const from = nodes.find((n) => n.id === edge.from)!;
        const to = nodes.find((n) => n.id === edge.to)!;
        const onPath = pathEdges.has(`${edge.from}-${edge.to}`);
        const midX = (from.x + to.x) / 2;
        const midY = (from.y + to.y) / 2;
        return (
          <g key={`${edge.from}-${edge.to}`}>
            <line
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              className={onPath ? "edge edge-path" : "edge"}
            />
            <rect x={midX - 11} y={midY - 10} width={22} height={16} className="edge-weight-bg" />
            <text x={midX} y={midY + 2} className="edge-weight">
              {edge.weight}
            </text>
          </g>
        );
      })}
      {nodes.map((node) => {
        let className = "graph-node";
        if (step.visited.includes(node.id)) className += " node-visited";
        if (step.frontier.includes(node.id)) className += " node-frontier";
        if (step.current === node.id) className += " node-current";
        if (step.path?.includes(node.id)) className += " node-path";
        const dist = step.distances[node.id];
        return (
          <g key={node.id}>
            <circle cx={node.x} cy={node.y} r={22} className={className} />
            <text x={node.x} y={node.y + 5} className="node-label">
              {node.id}
            </text>
            {dist !== undefined && (
              <text x={node.x} y={node.y + 38} className="node-dist">
                {dist === Infinity ? "∞" : dist}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
