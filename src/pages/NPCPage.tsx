import { useMemo, useState } from "react";
import { Controls } from "../components/Controls";
import { TreeView } from "../components/TreeView";
import { TSPView } from "../components/TSPView";
import { usePlayback } from "../usePlayback";
import { generateSubsetSumSteps, SUBSET_ITEMS, SUBSET_TARGET } from "../algorithms/npc/subsetSum";
import { generateTspSteps } from "../algorithms/npc/tsp";
import { cities } from "../algorithms/npc/tspData";

type Algo = "subsetsum" | "tsp";

export function NPCPage() {
  const [algo, setAlgo] = useState<Algo>("subsetsum");

  const subsetSum = useMemo(() => generateSubsetSumSteps(), []);
  const tsp = useMemo(() => generateTspSteps(), []);

  const totalSteps = algo === "subsetsum" ? subsetSum.steps.length : tsp.steps.length;
  const playback = usePlayback(totalSteps);

  return (
    <div className="page">
      <div className="page-header">
        <h2>NP-Completeness</h2>
        <div className="algo-switch">
          <button
            className={algo === "subsetsum" ? "active" : ""}
            onClick={() => { setAlgo("subsetsum"); playback.reset(); }}
          >
            Subset Sum
          </button>
          <button
            className={algo === "tsp" ? "active" : ""}
            onClick={() => { setAlgo("tsp"); playback.reset(); }}
          >
            Traveling Salesman
          </button>
        </div>
      </div>

      {algo === "subsetsum" ? (
        <>
          <p className="dp-intro">
            Items: [{SUBSET_ITEMS.join(", ")}] · Target sum: {SUBSET_TARGET}. Each node tries "include" or
            "exclude" the next item — the search tree grows exponentially (2^n leaves), which is why no known
            polynomial algorithm solves NP-complete problems like this one in the general case.
          </p>
          <TreeView
            fullTree={subsetSum.steps[subsetSum.steps.length - 1].nodes}
            visibleNodes={subsetSum.steps[playback.stepIndex].nodes}
            activeId={subsetSum.steps[playback.stepIndex].activeId}
          />
          <div className="legend">
            <span className="legend-item"><span className="dot dot-active" /> exploring</span>
            <span className="legend-item"><span className="dot dot-dead" /> pruned / dead end</span>
            <span className="legend-item"><span className="dot dot-solution" /> solution found</span>
          </div>
          <p className="description">{subsetSum.steps[playback.stepIndex].description}</p>
        </>
      ) : (
        <>
          <p className="dp-intro">
            {cities.length} cities, brute-forcing every possible visiting order (fixing the start city) to find
            the shortest round trip — ({cities.length - 1}-1)! = {[1, 1, 2, 6, 24, 120][cities.length - 1]} routes
            to check. This is the Traveling Salesman Problem: no known algorithm solves it exactly in polynomial
            time for the general case.
          </p>
          <TSPView step={tsp.steps[playback.stepIndex]} />
          <div className="tsp-cost-row">
            <span>Current route cost: {tsp.steps[playback.stepIndex].cost || "—"}</span>
            <span>Best so far: {tsp.steps[playback.stepIndex].bestCost === Infinity ? "—" : tsp.steps[playback.stepIndex].bestCost}</span>
          </div>
          <div className="legend">
            <span className="legend-item"><span className="dot" style={{ background: "#fbbf24" }} /> route being tried</span>
            <span className="legend-item"><span className="dot" style={{ background: "#4ade80" }} /> best route so far</span>
          </div>
          <p className="description">{tsp.steps[playback.stepIndex].description}</p>
        </>
      )}

      <Controls
        stepIndex={playback.stepIndex}
        totalSteps={totalSteps}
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
