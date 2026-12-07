import { useMemo, useState } from "react";
import { Controls } from "../components/Controls";
import { GraphCanvas } from "../components/GraphCanvas";
import { usePlayback } from "../usePlayback";
import { generateBfsSteps } from "../algorithms/graph/bfs";
import { generateDijkstraSteps } from "../algorithms/graph/dijkstra";
import { generateDfsSteps } from "../algorithms/graph/dfs";

type Algo = "bfs" | "dfs" | "dijkstra";

export function GraphPage() {
  const [algo, setAlgo] = useState<Algo>("bfs");

  const steps = useMemo(() => {
    if (algo === "bfs") return generateBfsSteps();
    if (algo === "dfs") return generateDfsSteps();
    return generateDijkstraSteps();
  }, [algo]);

  const playback = usePlayback(steps.length);
  const step = steps[playback.stepIndex];

  return (
    <div className="page">
      <div className="page-header">
        <h2>Graph Traversal</h2>
        <div className="algo-switch">
          <button className={algo === "bfs" ? "active" : ""} onClick={() => { setAlgo("bfs"); playback.reset(); }}>
            BFS
          </button>
          <button className={algo === "dfs" ? "active" : ""} onClick={() => { setAlgo("dfs"); playback.reset(); }}>
            DFS
          </button>
          <button
            className={algo === "dijkstra" ? "active" : ""}
            onClick={() => { setAlgo("dijkstra"); playback.reset(); }}
          >
            Dijkstra
          </button>
        </div>
      </div>

      <GraphCanvas step={step} />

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
