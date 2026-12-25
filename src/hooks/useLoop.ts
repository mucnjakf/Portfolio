import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import { MotionService } from "../services/motionService.ts";

// Calls frame(seconds, delta) while the target can be seen and motion is on. Seconds only count
// while it runs, so nothing jumps after a pause.
export function useLoop(
  target: RefObject<Element | null>,
  frame: (seconds: number, delta: number) => void,
  margin = "0px",
) {
  const latest = useRef(frame);

  useEffect(() => {
    latest.current = frame;
  });

  useEffect(() => {
    let request = 0;
    let isSeen = false;
    let last = 0;
    let seconds = 0;

    const tick = (now: number) => {
      const delta = last ? Math.min((now - last) / 1000, 0.05) : 0;

      last = now;
      seconds += delta;
      request = requestAnimationFrame(tick);
      latest.current(seconds, delta);
    };

    const update = () => {
      const runs = isSeen && !MotionService.isStill() && !document.hidden;

      if (runs && !request) {
        last = 0;
        request = requestAnimationFrame(tick);
      } else if (!runs && request) {
        cancelAnimationFrame(request);
        request = 0;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isSeen = entries.at(-1)!.isIntersecting;
        update();
      },
      { rootMargin: margin },
    );
    const unsubscribe = MotionService.subscribe(update);

    observer.observe(target.current!);
    document.addEventListener("visibilitychange", update);

    return () => {
      cancelAnimationFrame(request);
      observer.disconnect();
      unsubscribe();
      document.removeEventListener("visibilitychange", update);
    };
  }, [target, margin]);
}
