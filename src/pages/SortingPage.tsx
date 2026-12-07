import { useMemo, useState } from "react";
import { Controls } from "../components/Controls";
import { ArrayBars } from "../components/ArrayBars";
import { usePlayback } from "../usePlayback";
import { generateQuickSortSteps } from "../algorithms/sorting/quickSort";
import { generateMergeSortSteps } from "../algorithms/sorting/mergeSort";

const INITIAL_ARRAY = [8, 3, 9, 1, 6, 4, 2, 7];

type Algo = "quick" | "merge";

export function SortingPage() {
  const [algo, setAlgo] = useState<Algo>("quick");

  const steps = useMemo(
    () => (algo === "quick" ? generateQuickSortSteps(INITIAL_ARRAY) : generateMergeSortSteps(INITIAL_ARRAY)),
    [algo]
  );

  const playback = usePlayback(steps.length);
  const step = steps[playback.stepIndex];

  return (
    <div className="page">
      <div className="page-header">
        <h2>Sorting</h2>
        <div className="algo-switch">
          <button className={algo === "quick" ? "active" : ""} onClick={() => { setAlgo("quick"); playback.reset(); }}>
            Quicksort
          </button>
          <button className={algo === "merge" ? "active" : ""} onClick={() => { setAlgo("merge"); playback.reset(); }}>
            Merge Sort
          </button>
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
