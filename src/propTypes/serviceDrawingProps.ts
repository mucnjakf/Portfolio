import type { RefObject } from "react";

export type ServiceDrawingProps = {
  stage: RefObject<HTMLElement | null>;
  /* Where the line that sweeps over the drawing is: before it, on it or after it */
  phase: "before" | "on" | "after";
  /* The same as a number, 0 to 1, for what is drawn frame by frame */
  progress: RefObject<number>;
  /* How much of the drawing's 640 can be seen, the middle of it */
  shown: number;
};
