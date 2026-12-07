import type { SortStep } from "../../types";

export function generateMergeSortSteps(input: number[]): SortStep[] {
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

  function merge(lo: number, mid: number, hi: number) {
    const left = array.slice(lo, mid + 1);
    const right = array.slice(mid + 1, hi + 1);
    pushStep({}, `Merging sub-arrays [${lo}..${mid}] and [${mid + 1}..${hi}].`);
    let i = 0;
    let j = 0;
    let k = lo;
    while (i < left.length && j < right.length) {
      pushStep({ compare: [lo + i, mid + 1 + j] }, `Comparing ${left[i]} and ${right[j]}.`);
      if (left[i] <= right[j]) {
        array[k] = left[i];
        i++;
      } else {
        array[k] = right[j];
        j++;
      }
      pushStep({ swap: [k, k] }, `Placing ${array[k]} at index ${k}.`);
      k++;
    }
    while (i < left.length) {
      array[k] = left[i];
      pushStep({ swap: [k, k] }, `Placing remaining ${array[k]} at index ${k}.`);
      i++;
      k++;
    }
    while (j < right.length) {
      array[k] = right[j];
      pushStep({ swap: [k, k] }, `Placing remaining ${array[k]} at index ${k}.`);
      j++;
      k++;
    }
    for (let x = lo; x <= hi; x++) sorted.add(x);
    pushStep({}, `Range [${lo}..${hi}] merged and sorted.`);
  }

  function mergeSort(lo: number, hi: number) {
    if (lo >= hi) {
      sorted.add(lo);
      return;
    }
    const mid = Math.floor((lo + hi) / 2);
    pushStep({}, `Splitting [${lo}..${hi}] into [${lo}..${mid}] and [${mid + 1}..${hi}].`);
    mergeSort(lo, mid);
    mergeSort(mid + 1, hi);
    sorted.delete(lo);
    merge(lo, mid, hi);
  }

  pushStep({}, "Starting Merge Sort.");
  mergeSort(0, array.length - 1);
  pushStep({}, "Array fully sorted.");
  return steps;
}
