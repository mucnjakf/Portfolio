import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import { useLoop } from "./useLoop.ts";
import { useMotion } from "./useMotion.ts";
import { useSize } from "./useSize.ts";
import { useTheme } from "./useTheme.ts";

type Picture = {
  pen: CanvasRenderingContext2D;
  width: number;
  height: number;
  /* A colour of the page, by its name */
  colour: (name: string) => string;
  seconds: number;
  delta: number;
};

// A canvas that draws in CSS pixels, every frame while it can be seen. It is drawn once more when
// its size or the colours change, which is all it does where nothing moves.
export function useCanvas(
  canvas: RefObject<HTMLCanvasElement | null>,
  draw: (picture: Picture) => void,
) {
  const { width, height } = useSize(canvas);
  const theme = useTheme();
  const { still } = useMotion();
  const colours = useRef(new Map<string, string>());
  const time = useRef(0);

  const paint = (seconds: number, delta: number) => {
    time.current = seconds;
    draw({
      pen: canvas.current!.getContext("2d")!,
      width,
      height,
      seconds,
      delta,
      colour: (name) => {
        if (!colours.current.has(name)) {
          const styles = getComputedStyle(document.documentElement);

          colours.current.set(
            name,
            styles.getPropertyValue(`--color-${name}`).trim(),
          );
        }

        return colours.current.get(name)!;
      },
    });
  };

  useLoop(canvas, paint);

  useEffect(() => {
    const ratio = Math.min(window.devicePixelRatio, 2);
    const element = canvas.current!;

    element.width = Math.round(width * ratio);
    element.height = Math.round(height * ratio);
    element.getContext("2d")!.setTransform(ratio, 0, 0, ratio, 0, 0);
    colours.current.clear();
    paint(time.current, 0);
    // Only what changes the picture itself, not every new "draw"
    // oxlint-disable-next-line react/exhaustive-deps
  }, [canvas, width, height, theme, still]);
}
