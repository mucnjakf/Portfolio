import type { RefObject } from "react";
import { useStory } from "./useStory.ts";

// Somebody writes something down and saves it, one entry after the other. "phases" are the seconds
// of pressing the button, of looking at what was saved, and then of writing the next entry.
export function useEntries(
  target: RefObject<Element | null>,
  count: number,
  phases: number[],
) {
  // It starts with the first entry written, and where nothing moves that one is saved
  const moment =
    useStory(target, Array.from({ length: count }, () => phases).flat(), {
      first: 1.4,
      rest: 1,
    }) + phases.length;
  const phase = moment % phases.length;
  const round = Math.floor(moment / phases.length);
  const isWriting = phase > 1;

  return {
    at: (isWriting ? round : round - 1) % count,
    // How many are saved. They are taken away as the first one is written again.
    saved: isWriting ? round % count : round - 1 + phase,
    isPressed: phase === 0,
    isSaved: phase === 1,
    // How far the writing has come, 0 to phases.length - 3
    written: isWriting ? phase - 2 : phases.length - 3,
  };
}
