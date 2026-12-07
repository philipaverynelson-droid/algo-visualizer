import type { SortStep } from "../types";

export function ArrayBars({ step }: { step: SortStep }) {
  const max = Math.max(...step.array, 1);
  return (
    <div className="array-bars">
      {step.array.map((value, i) => {
        let className = "bar";
        if (step.sorted.includes(i)) className += " bar-sorted";
        if (step.pivot === i) className += " bar-pivot";
        if (step.compare && step.compare.includes(i)) className += " bar-compare";
        if (step.swap && step.swap.includes(i)) className += " bar-swap";
        return (
          <div key={i} className="bar-col">
            <div className={className} style={{ height: `${(value / max) * 100}%` }}>
              <span className="bar-value">{value}</span>
            </div>
            <span className="bar-index">{i}</span>
          </div>
        );
      })}
    </div>
  );
}
