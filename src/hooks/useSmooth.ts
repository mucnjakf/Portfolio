import { animate } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { MotionService } from "../services/motionService.ts";

// Follows a number, and takes a moment to get to the next one
export function useSmooth(value: number, seconds = 0.9) {
  const [shown, setShown] = useState(value);
  const last = useRef(value);

  useEffect(() => {
    if (value === last.current) {
      return;
    }

    const run = animate(last.current, value, {
      duration: MotionService.isReduced() ? 0 : seconds,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (next) => {
        last.current = next;
        setShown(next);
      },
    });

    return () => run.stop();
  }, [value, seconds]);

  return shown;
}
