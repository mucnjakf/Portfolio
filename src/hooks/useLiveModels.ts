import { useInView } from "motion/react";
import { useEffect } from "react";
import type { RefObject } from "react";

// The studio's working models are the heaviest part of the page, so they are only loaded once the
// target is less than a window away
export function useLiveModels(target: RefObject<HTMLElement | null>) {
  const isNear = useInView(target, { margin: "100% 0px", once: true });

  useEffect(() => {
    if (isNear) {
      import("../vendor/liveModels.js");
    }
  }, [isNear]);
}
