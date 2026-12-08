import { describe, expect, it } from "vitest";
import { CAPACITY, generateKnapsackSteps, items } from "./knapsack";

/** Independent reference: try every subset. */
function bruteForceBest(): number {
  let best = 0;
  for (let mask = 0; mask < 1 << items.length; mask++) {
    let weight = 0;
    let value = 0;
    items.forEach((it, i) => {
      if (mask & (1 << i)) {
        weight += it.weight;
        value += it.value;
      }
    });
    if (weight <= CAPACITY) best = Math.max(best, value);
  }
  return best;
}

describe("0/1 Knapsack", () => {
  const { steps, chosen } = generateKnapsackSteps();
  const finalTable = steps.at(-1)!.table;

  it("fills the bottom-right cell with the optimal value", () => {
    expect(finalTable[items.length][CAPACITY]).toBe(bruteForceBest());
  });

  it("chooses items that fit and achieve the optimal value", () => {
    const weight = chosen.reduce((s, it) => s + it.weight, 0);
    const value = chosen.reduce((s, it) => s + it.value, 0);
    expect(weight).toBeLessThanOrEqual(CAPACITY);
    expect(value).toBe(bruteForceBest());
  });

  it("fills every cell by the end", () => {
    for (const row of finalTable) {
      for (const cell of row) expect(cell).not.toBeNull();
    }
  });

  it("fills exactly one new cell per step after the base case", () => {
    const filled = (t: (number | null)[][]) => t.flat().filter((c) => c !== null).length;
    // steps[0] is the base row; the last step is the traceback summary
    for (let i = 1; i < steps.length - 1; i++) {
      expect(filled(steps[i].table)).toBe(filled(steps[i - 1].table) + 1);
    }
  });

  it("highlights one chosen cell per chosen item", () => {
    expect(steps.at(-1)!.chosen).toHaveLength(chosen.length);
  });
});
