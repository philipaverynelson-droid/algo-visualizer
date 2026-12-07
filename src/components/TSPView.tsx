import type { TSPStep } from "../types";
import { cities } from "../algorithms/npc/tspData";

function routeEdges(route: string[]): [string, string][] {
  const edges: [string, string][] = [];
  for (let i = 0; i < route.length - 1; i++) edges.push([route[i], route[i + 1]]);
  return edges;
}

export function TSPView({ step }: { step: TSPStep }) {
  const bestEdges = routeEdges(step.bestRoute);
  const currentEdges = routeEdges(step.route);

  const cityAt = (id: string) => cities.find((c) => c.id === id)!;

  return (
    <svg viewBox="0 0 520 440" className="graph-canvas">
      {bestEdges.map(([a, b], i) => {
        const ca = cityAt(a);
        const cb = cityAt(b);
        return <line key={`best-${i}`} x1={ca.x} y1={ca.y} x2={cb.x} y2={cb.y} className="tsp-edge-best" />;
      })}
      {currentEdges.map(([a, b], i) => {
        const ca = cityAt(a);
        const cb = cityAt(b);
        return <line key={`cur-${i}`} x1={ca.x} y1={ca.y} x2={cb.x} y2={cb.y} className="tsp-edge-current" />;
      })}
      {cities.map((city) => (
        <g key={city.id}>
          <circle cx={city.x} cy={city.y} r={20} className="graph-node node-visited" />
          <text x={city.x} y={city.y + 5} className="node-label">
            {city.id}
          </text>
        </g>
      ))}
    </svg>
  );
}
