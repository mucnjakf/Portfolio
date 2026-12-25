import { useRef, useState } from "react";
import type { RefObject } from "react";
import { useLoop } from "./useLoop.ts";
import { useMotion } from "./useMotion.ts";

const Seconds = 1.4;

// Counts from 0 to the goal once, when the target comes into view. Without motion it is there
// from the start.
export function useCount(
  target: RefObject<Element | null>,
  goal: number,
  isReady = true,
) {
  const { still } = useMotion();
  const [count, setCount] = useState(0);
  const time = useRef(0);

  useLoop(target, (_, delta) => {
    if (!isReady || time.current >= Seconds) {
      return;
    }

    time.current += delta;

    // Fast at first, and slower towards the end
    const left = 1 - Math.min(time.current / Seconds, 1);

    setCount(Math.round(goal * (1 - left ** 3)));
  });

  return still ? goal : count;
}
