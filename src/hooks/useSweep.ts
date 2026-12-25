import { useInView } from "motion/react";
import { useRef, useState } from "react";
import type { RefObject } from "react";
import { useLoop } from "./useLoop.ts";
import { useMotion } from "./useMotion.ts";

const Seconds = 6;

// A line sweeps over the target once, as soon as most of it can be seen. The target's --sweep
// follows it from 0 to 1, and so does "progress". Without motion it has already passed.
export function useSweep(target: RefObject<HTMLElement | null>, delay = 0) {
  const { still } = useMotion();
  const isSeen = useInView(target, { amount: 0.55, once: true });
  const [phase, setPhase] = useState<"before" | "on" | "after">("before");
  const time = useRef(-delay);
  const progress = useRef(0);

  if (still && phase !== "after") {
    setPhase("after");
  }

  useLoop(target, (_, delta) => {
    if (!isSeen || phase === "after") {
      return;
    }

    time.current += delta;

    if (time.current < 0) {
      return;
    }

    progress.current = Math.min(time.current / Seconds, 1);
    target.current!.style.setProperty("--sweep", `${progress.current}`);
    setPhase(progress.current < 1 ? "on" : "after");
  });

  return { phase, progress };
}
