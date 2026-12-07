import type { DPStep } from "../types";
import { items, CAPACITY } from "../algorithms/dp/knapsack";

export function DPTable({ step }: { step: DPStep }) {
  const chosenSet = new Set((step.chosen ?? []).map(([i, w]) => `${i}-${w}`));
  return (
    <div className="dp-table-wrap">
      <table className="dp-table">
        <thead>
          <tr>
            <th></th>
            {Array.from({ length: CAPACITY + 1 }, (_, w) => (
              <th key={w}>{w}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {step.table.map((row, i) => (
            <tr key={i}>
              <th>{i === 0 ? "∅" : items[i - 1].name}</th>
              {row.map((value, w) => {
                const isCurrent = step.current?.[0] === i && step.current?.[1] === w;
                const isChosen = chosenSet.has(`${i}-${w}`);
                let className = "dp-cell";
                if (isCurrent) className += " dp-cell-current";
                if (isChosen) className += " dp-cell-chosen";
                return (
                  <td key={w} className={className}>
                    {value === null ? "" : value}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
