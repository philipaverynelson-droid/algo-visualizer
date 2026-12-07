interface ControlsProps {
  stepIndex: number;
  totalSteps: number;
  playing: boolean;
  speed: number;
  atStart: boolean;
  atEnd: boolean;
  onPlayPause: () => void;
  onStepForward: () => void;
  onStepBack: () => void;
  onReset: () => void;
  onSpeedChange: (speed: number) => void;
  onScrub: (index: number) => void;
}

export function Controls({
  stepIndex,
  totalSteps,
  playing,
  speed,
  atStart,
  atEnd,
  onPlayPause,
  onStepForward,
  onStepBack,
  onReset,
  onSpeedChange,
  onScrub,
}: ControlsProps) {
  return (
    <div className="controls">
      <div className="controls-buttons">
        <button onClick={onReset} aria-label="Reset">
          ⟲
        </button>
        <button onClick={onStepBack} disabled={atStart} aria-label="Step back">
          ◀
        </button>
        <button onClick={onPlayPause} className="play-btn" aria-label={playing ? "Pause" : "Play"}>
          {playing ? "⏸" : "▶"}
        </button>
        <button onClick={onStepForward} disabled={atEnd} aria-label="Step forward">
          ▶
        </button>
        <label className="speed-label">
          Speed
          <select value={speed} onChange={(e) => onSpeedChange(Number(e.target.value))}>
            <option value={0.5}>0.5x</option>
            <option value={1}>1x</option>
            <option value={2}>2x</option>
            <option value={4}>4x</option>
          </select>
        </label>
      </div>
      <input
        className="scrubber"
        type="range"
        min={0}
        max={Math.max(totalSteps - 1, 0)}
        value={stepIndex}
        onChange={(e) => onScrub(Number(e.target.value))}
      />
      <div className="step-count">
        Step {stepIndex + 1} / {totalSteps}
      </div>
    </div>
  );
}
