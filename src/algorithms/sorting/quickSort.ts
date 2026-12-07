import type { SortStep } from "../../types";

export function generateQuickSortSteps(input: number[]): SortStep[] {
  const array = [...input];
  const steps: SortStep[] = [];
  const sorted = new Set<number>();

  const pushStep = (opts: Partial<SortStep>, description: string) => {
    steps.push({
      array: [...array],
      sorted: [...sorted],
      description,
      ...opts,
    });
  };

  function partition(lo: number, hi: number): number {
    const pivot = array[hi];
    pushStep({ pivot: hi }, `Choosing pivot = ${pivot} (index ${hi}).`);
    let i = lo;
    for (let j = lo; j < hi; j++) {
      pushStep({ pivot: hi, compare: [j, hi] }, `Comparing array[${j}] = ${array[j]} with pivot ${pivot}.`);
      if (array[j] < pivot) {
        if (i !== j) {
          [array[i], array[j]] = [array[j], array[i]];
          pushStep({ pivot: hi, swap: [i, j] }, `Swapping index ${i} and ${j} (${array[j]} < pivot).`);
        }
        i++;
      }
    }
    [array[i], array[hi]] = [array[hi], array[i]];
    pushStep({ pivot: i, swap: [i, hi] }, `Placing pivot into its sorted position at index ${i}.`);
    sorted.add(i);
    return i;
  }

  function quickSort(lo: number, hi: number) {
    if (lo > hi) return;
    if (lo === hi) {
      sorted.add(lo);
      pushStep({}, `Single element at index ${lo} is trivially sorted.`);
      return;
    }
    const p = partition(lo, hi);
    quickSort(lo, p - 1);
    quickSort(p + 1, hi);
  }

  pushStep({}, "Starting Quicksort.");
  quickSort(0, array.length - 1);
  for (let i = 0; i < array.length; i++) sorted.add(i);
  pushStep({}, "Array fully sorted.");
  return steps;
}
