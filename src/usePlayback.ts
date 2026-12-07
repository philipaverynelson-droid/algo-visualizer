import { useEffect, useRef, useState } from "react";

export function usePlayback(totalSteps: number) {
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (!playing) return;
    const delay = 650 / speed;
    intervalRef.current = window.setInterval(() => {
      setStepIndex((i) => {
        if (i + 1 >= totalSteps) {
          setPlaying(false);
          return totalSteps - 1;
        }
        return i + 1;
      });
    }, delay);
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, [playing, speed, totalSteps]);

  const reset = () => {
    setPlaying(false);
    setStepIndex(0);
  };

  const stepForward = () => setStepIndex((i) => Math.min(i + 1, totalSteps - 1));
  const stepBack = () => setStepIndex((i) => Math.max(i - 1, 0));

  return {
    stepIndex,
    setStepIndex,
    playing,
    setPlaying,
    speed,
    setSpeed,
    reset,
    stepForward,
    stepBack,
    atEnd: stepIndex >= totalSteps - 1,
    atStart: stepIndex <= 0,
  };
}
