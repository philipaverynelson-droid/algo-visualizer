import { useMemo } from "react";
import { Controls } from "../components/Controls";
import { DPTable } from "../components/DPTable";
import { usePlayback } from "../usePlayback";
import { generateKnapsackSteps, items, CAPACITY } from "../algorithms/dp/knapsack";

export function DPPage() {
  const { steps } = useMemo(() => generateKnapsackSteps(), []);
  const playback = usePlayback(steps.length);
  const step = steps[playback.stepIndex];

  return (
    <div className="page">
      <div className="page-header">
        <h2>Dynamic Programming — 0/1 Knapsack</h2>
      </div>

      <p className="dp-intro">
        Capacity: {CAPACITY}. Items: {items.map((it) => `${it.name} (w=${it.weight}, v=${it.value})`).join(" · ")}
      </p>

      <DPTable step={step} />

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
