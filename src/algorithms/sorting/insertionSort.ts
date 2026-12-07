import type { SortStep } from "../../types";

export function generateInsertionSortSteps(input: number[]): SortStep[] {
  const array = [...input];
  const steps: SortStep[] = [];
  const sorted = new Set<number>([0]);
  const n = array.length;

  const pushStep = (opts: Partial<SortStep>, description: string) => {
    steps.push({ array: [...array], sorted: [...sorted], description, ...opts });
  };

  pushStep({}, "Starting Insertion Sort. First element trivially sorted.");

  for (let i = 1; i < n; i++) {
    let j = i;
    pushStep({ compare: [j - 1, j] }, `Considering array[${i}] = ${array[i]} for insertion into sorted prefix.`);
    while (j > 0 && array[j - 1] > array[j]) {
      [array[j - 1], array[j]] = [array[j], array[j - 1]];
      pushStep({ swap: [j - 1, j] }, `Shifting left: swapping index ${j - 1} and ${j}.`);
      j--;
    }
    sorted.add(i);
    pushStep({}, `Element inserted at index ${j}. Sorted prefix now [0..${i}].`);
  }
  pushStep({}, "Array fully sorted.");
  return steps;
}
