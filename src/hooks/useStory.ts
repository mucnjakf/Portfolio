import { useRef, useState } from "react";
import type { RefObject } from "react";
import { useLoop } from "./useLoop.ts";
import { useMotion } from "./useMotion.ts";

// Goes through moments, given as the seconds each of them takes, over and over while the target can
// be seen. Returns the number of the moment it is at, -1 before the first one. "rest" is the moment
// whose picture stands for the whole story where nothing moves.
export function useStory(
  target: RefObject<Element | null>,
  moments: number[],
  {
    first = 0,
    rest = moments.length - 1,
    isReady = true,
    skips = () => false,
  }: {
    first?: number;
    rest?: number;
    isReady?: boolean;
    skips?: (moment: number) => boolean;
  } = {},
) {
  const { reduced, paused } = useMotion();
  const [moment, setMoment] = useState(-1);
  const at = useRef(-1);
  const left = useRef(first);

  useLoop(target, (_, delta) => {
    if (!isReady) {
      return;
    }

    left.current -= delta;

    if (left.current > 0) {
      return;
    }

    do {
      at.current = (at.current + 1) % moments.length;
    } while (skips(at.current));

    left.current = moments[at.current];
    setMoment(at.current);
  });

  return reduced || (paused && moment < 0) ? rest : moment;
}
