import type { SortStep } from "../../types";

export function generateBubbleSortSteps(input: number[]): SortStep[] {
  const array = [...input];
  const steps: SortStep[] = [];
  const sorted = new Set<number>();
  const n = array.length;

  const pushStep = (opts: Partial<SortStep>, description: string) => {
    steps.push({ array: [...array], sorted: [...sorted], description, ...opts });
  };

  pushStep({}, "Starting Bubble Sort.");

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
      pushStep({ compare: [j, j + 1] }, `Comparing array[${j}] = ${array[j]} and array[${j + 1}] = ${array[j + 1]}.`);
      if (array[j] > array[j + 1]) {
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
        swapped = true;
        pushStep({ swap: [j, j + 1] }, `Swapping index ${j} and ${j + 1}.`);
      }
    }
    sorted.add(n - 1 - i);
    pushStep({}, `Largest remaining element bubbled to index ${n - 1 - i}.`);
    if (!swapped) break;
  }
  for (let i = 0; i < n; i++) sorted.add(i);
  pushStep({}, "Array fully sorted.");
  return steps;
}
