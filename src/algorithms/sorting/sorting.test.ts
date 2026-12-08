import { describe, expect, it } from "vitest";
import type { SortStep } from "../../types";
import { generateQuickSortSteps } from "./quickSort";
import { generateMergeSortSteps } from "./mergeSort";
import { generateBubbleSortSteps } from "./bubbleSort";
import { generateInsertionSortSteps } from "./insertionSort";
import { generateHeapSortSteps } from "./heapSort";

const GENERATORS: Record<string, (arr: number[]) => SortStep[]> = {
  quick: generateQuickSortSteps,
  merge: generateMergeSortSteps,
  bubble: generateBubbleSortSteps,
  insertion: generateInsertionSortSteps,
  heap: generateHeapSortSteps,
};

const INPUTS: number[][] = [
  [8, 3, 9, 1, 6, 4, 2, 7], // the array the app ships with
  [1],
  [2, 1],
  [1, 2, 3, 4, 5], // already sorted
  [5, 4, 3, 2, 1], // reversed
  [3, 1, 3, 2, 1, 2], // duplicates
  [10, -4, 0, 7, -4, 99, 3],
];

const ascending = (arr: number[]) => [...arr].sort((a, b) => a - b);

describe.each(Object.entries(GENERATORS))("%s sort", (_name, generate) => {
  it.each(INPUTS.map((a) => [a]))("sorts %j", (input) => {
    const steps = generate(input);
    const last = steps[steps.length - 1];
    expect(last.array).toEqual(ascending(input));
  });

  it("marks every index sorted by the final step", () => {
    const input = INPUTS[0];
    const last = generate(input).at(-1)!;
    expect([...last.sorted].sort((a, b) => a - b)).toEqual(input.map((_, i) => i));
  });

  it("does not mutate its input", () => {
    const input = [4, 2, 5, 1, 3];
    generate(input);
    expect(input).toEqual([4, 2, 5, 1, 3]);
  });

  // Merge sort writes merged values back over the array, so mid-merge frames
  // legitimately show a value duplicated and another missing.
  it.skipIf(_name === "merge")("every step is a permutation of the input", () => {
    const input = INPUTS[0];
    for (const step of generate(input)) {
      expect(ascending(step.array)).toEqual(ascending(input));
    }
  });

  it("only highlights in-bounds indices", () => {
    const input = INPUTS[0];
    const inBounds = (i: number) => i >= 0 && i < input.length;
    for (const step of generate(input)) {
      for (const i of [...(step.compare ?? []), ...(step.swap ?? []), ...step.sorted]) {
        expect(inBounds(i)).toBe(true);
      }
      if (step.pivot !== undefined) expect(inBounds(step.pivot)).toBe(true);
    }
  });

  it("returns snapshots, not shared references", () => {
    const steps = generate(INPUTS[0]);
    expect(steps[0].array).not.toBe(steps.at(-1)!.array);
    expect(steps[0].array).toEqual(INPUTS[0]);
  });
});
