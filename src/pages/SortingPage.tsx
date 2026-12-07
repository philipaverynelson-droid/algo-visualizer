import { useMemo, useState } from "react";
import { Controls } from "../components/Controls";
import { ArrayBars } from "../components/ArrayBars";
import { usePlayback } from "../usePlayback";
import { generateQuickSortSteps } from "../algorithms/sorting/quickSort";
import { generateMergeSortSteps } from "../algorithms/sorting/mergeSort";
import { generateBubbleSortSteps } from "../algorithms/sorting/bubbleSort";
import { generateInsertionSortSteps } from "../algorithms/sorting/insertionSort";
import { generateHeapSortSteps } from "../algorithms/sorting/heapSort";

const INITIAL_ARRAY = [8, 3, 9, 1, 6, 4, 2, 7];

type Algo = "quick" | "merge" | "bubble" | "insertion" | "heap";

const GENERATORS: Record<Algo, (arr: number[]) => ReturnType<typeof generateQuickSortSteps>> = {
  quick: generateQuickSortSteps,
  merge: generateMergeSortSteps,
  bubble: generateBubbleSortSteps,
  insertion: generateInsertionSortSteps,
  heap: generateHeapSortSteps,
};

const LABELS: Record<Algo, string> = {
  quick: "Quicksort",
  merge: "Merge Sort",
  bubble: "Bubble Sort",
  insertion: "Insertion Sort",
  heap: "Heap Sort",
};

export function SortingPage() {
  const [algo, setAlgo] = useState<Algo>("quick");

  const steps = useMemo(() => GENERATORS[algo](INITIAL_ARRAY), [algo]);

  const playback = usePlayback(steps.length);
  const step = steps[playback.stepIndex];

  return (
    <div className="page">
      <div className="page-header">
        <h2>Sorting</h2>
        <div className="algo-switch">
          {(Object.keys(LABELS) as Algo[]).map((id) => (
            <button
              key={id}
              className={algo === id ? "active" : ""}
              onClick={() => { setAlgo(id); playback.reset(); }}
            >
              {LABELS[id]}
            </button>
          ))}
        </div>
      </div>

      <ArrayBars step={step} />

      <p className="description">{step.description}</p>

      <Controls
        stepIndex={playback.stepIndex}
        totalSteps={steps.length}
        playing={playback.playing}
        speed={playback.speed}
        atStart={playback.atStart}
        atEnd={playback.atEnd}
        onPlayPause={() => playback.setPlaying((p) => !p)}
        onStepForward={playback.stepForward}
        onStepBack={playback.stepBack}
        onReset={playback.reset}
        onSpeedChange={playback.setSpeed}
        onScrub={playback.setStepIndex}
      />
    </div>
  );
}
