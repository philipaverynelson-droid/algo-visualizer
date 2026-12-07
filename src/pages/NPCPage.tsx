import { useMemo } from "react";
import { Controls } from "../components/Controls";
import { TreeView } from "../components/TreeView";
import { usePlayback } from "../usePlayback";
import { generateSubsetSumSteps, SUBSET_ITEMS, SUBSET_TARGET } from "../algorithms/npc/subsetSum";

export function NPCPage() {
  const { steps } = useMemo(() => generateSubsetSumSteps(), []);
  const playback = usePlayback(steps.length);
  const step = steps[playback.stepIndex];
  const fullTree = steps[steps.length - 1].nodes;

  return (
    <div className="page">
      <div className="page-header">
        <h2>NP-Completeness — Subset Sum (Brute Force)</h2>
      </div>

      <p className="dp-intro">
        Items: [{SUBSET_ITEMS.join(", ")}] · Target sum: {SUBSET_TARGET}. Each node tries "include" or "exclude"
        the next item — the search tree grows exponentially (2^n leaves), which is why no known polynomial
        algorithm solves NP-complete problems like this one in the general case.
      </p>

      <TreeView fullTree={fullTree} visibleNodes={step.nodes} activeId={step.activeId} />

      <div className="legend">
        <span className="legend-item"><span className="dot dot-active" /> exploring</span>
        <span className="legend-item"><span className="dot dot-dead" /> pruned / dead end</span>
        <span className="legend-item"><span className="dot dot-solution" /> solution found</span>
      </div>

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
