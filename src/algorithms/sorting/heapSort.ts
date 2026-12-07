import type { SortStep } from "../../types";

export function generateHeapSortSteps(input: number[]): SortStep[] {
  const array = [...input];
  const steps: SortStep[] = [];
  const sorted = new Set<number>();
  const n = array.length;

  const pushStep = (opts: Partial<SortStep>, description: string) => {
    steps.push({ array: [...array], sorted: [...sorted], description, ...opts });
  };

  function siftDown(start: number, end: number) {
    let root = start;
    for (;;) {
      let child = 2 * root + 1;
      if (child > end) break;
      if (child + 1 <= end) {
        pushStep({ compare: [child, child + 1] }, `Comparing children at index ${child} and ${child + 1}.`);
        if (array[child] < array[child + 1]) child++;
      }
      pushStep({ compare: [root, child] }, `Comparing node ${root} = ${array[root]} with larger child ${child} = ${array[child]}.`);
      if (array[root] < array[child]) {
        [array[root], array[child]] = [array[child], array[root]];
        pushStep({ swap: [root, child] }, `Swapping index ${root} and ${child} to restore heap property.`);
        root = child;
      } else {
        break;
      }
    }
  }

  pushStep({}, "Starting Heap Sort: building a max-heap.");
  for (let start = Math.floor(n / 2) - 1; start >= 0; start--) {
    siftDown(start, n - 1);
  }
  pushStep({}, "Max-heap built. Repeatedly extracting the maximum.");

  for (let end = n - 1; end > 0; end--) {
    [array[0], array[end]] = [array[end], array[0]];
    sorted.add(end);
    pushStep({ swap: [0, end] }, `Swapping root (max) with index ${end}, shrinking the heap.`);
    siftDown(0, end - 1);
  }
  sorted.add(0);
  pushStep({}, "Array fully sorted.");
  return steps;
}
