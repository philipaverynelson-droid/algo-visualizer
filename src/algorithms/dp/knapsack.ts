import type { DPStep } from "../../types";

export interface KnapsackItem {
  name: string;
  weight: number;
  value: number;
}

export const items: KnapsackItem[] = [
  { name: "Gold bar", weight: 3, value: 60 },
  { name: "Statue", weight: 4, value: 70 },
  { name: "Painting", weight: 2, value: 30 },
  { name: "Vase", weight: 5, value: 90 },
];

export const CAPACITY = 8;

export function generateKnapsackSteps(): { steps: DPStep[]; chosen: KnapsackItem[] } {
  const n = items.length;
  const table: (number | null)[][] = Array.from({ length: n + 1 }, () =>
    Array.from({ length: CAPACITY + 1 }, () => null)
  );
  for (let w = 0; w <= CAPACITY; w++) table[0][w] = 0;

  const steps: DPStep[] = [];
  const pushStep = (opts: Partial<DPStep>, description: string) => {
    steps.push({ table: table.map((row) => [...row]), description, ...opts });
  };

  pushStep({}, "Base case: with 0 items, max value is 0 for any capacity.");

  for (let i = 1; i <= n; i++) {
    const item = items[i - 1];
    for (let w = 0; w <= CAPACITY; w++) {
      const without = table[i - 1][w]!;
      if (item.weight > w) {
        table[i][w] = without;
        pushStep(
          { current: [i, w] },
          `Item "${item.name}" (weight ${item.weight}) doesn't fit in capacity ${w}; carry forward ${without}.`
        );
      } else {
        const with_ = table[i - 1][w - item.weight]! + item.value;
        table[i][w] = Math.max(without, with_);
        pushStep(
          { current: [i, w] },
          `Capacity ${w}: max(skip "${item.name}" = ${without}, take it = ${with_}) = ${table[i][w]}.`
        );
      }
    }
  }

  const chosen: KnapsackItem[] = [];
  let w = CAPACITY;
  const chosenCells: [number, number][] = [];
  for (let i = n; i > 0; i--) {
    if (table[i][w] !== table[i - 1][w]) {
      chosen.unshift(items[i - 1]);
      chosenCells.push([i, w]);
      w -= items[i - 1].weight;
    }
  }
  pushStep(
    { chosen: chosenCells },
    `Optimal value is ${table[n][CAPACITY]}, achieved by taking: ${chosen.map((c) => c.name).join(", ")}.`
  );

  return { steps, chosen };
}
