import { useSyncExternalStore } from "react";
import { MotionService } from "../services/motionService.ts";

// reduced: the visitor's system asks for less motion. paused: they pressed the page's pause button.
export function useMotion() {
  const reduced = useSyncExternalStore(
    MotionService.subscribe,
    MotionService.isReduced,
  );
  const paused = useSyncExternalStore(
    MotionService.subscribe,
    MotionService.isPaused,
  );

  return { reduced, paused, still: reduced || paused };
}
