import type { RefObject } from "react";
import { useMotion } from "./useMotion.ts";
import { useStory } from "./useStory.ts";
import { DataService } from "../services/dataService.tsx";

const Reels = DataService.getReels();
// Look at a screen, go to what will be pressed, press it, and see the next screen
const Phases = [1.5, 1.05, 0.17, 0.85];

// Goes through the screenshots of a reel: which one is shown, and where the pointer is on it
export function useReel(
  target: RefObject<Element | null>,
  id: string,
  size: { width: number; height: number },
) {
  const { reduced } = useMotion();
  const { frames } = Reels.find((reel) => reel.id === id)!;
  const moment = Math.max(
    useStory(
      target,
      frames.flatMap(() => Phases),
      { rest: 0 },
    ),
    0,
  );
  const at = Math.floor(moment / Phases.length);
  const phase = moment % Phases.length;
  // Between the presses the pointer waits somewhere around the middle
  const pointer = phase
    ? frames[at]
    : {
        x: size.width * (0.5 + 0.16 * Math.sin(at * 2)),
        y: size.height * (0.46 + 0.12 * Math.cos(at * 3)),
      };

  return {
    screens: frames.map((frame) => frame.screen),
    shown: phase === Phases.length - 1 ? (at + 1) % frames.length : at,
    pointer: reduced ? null : { x: pointer.x, y: pointer.y },
    isPressing: phase >= 2,
  };
}
