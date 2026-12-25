import DrawnPort from "./DrawnPort.tsx";
import { WayService } from "../../services/wayService.ts";
import type { Point } from "../../types/point.ts";

// Something on its way to an empty square. "part" is how far it gets, 0 to 1, and "seconds" how
// long that takes. Between two corners it moves evenly.
function DrawnTrip({
  way,
  part,
  seconds,
  size,
  isShown,
}: {
  way: Point[];
  part: number;
  seconds: number;
  size: number;
  isShown: boolean;
}) {
  const path = WayService.getPath(way);
  const [x, y] = WayService.getPlace(way, part * WayService.getLength(way));
  const [endX, endY] = way.at(-1)!;
  const transitionDuration = `${seconds}s`;

  return (
    <>
      <path d={path} strokeWidth={2} className="fill-none stroke-edge" />
      <DrawnPort
        x={endX}
        y={endY}
        size={size - 1.5}
        className="fill-paper stroke-ink stroke-[1.5]"
      />
      <g
        className={`transition-opacity duration-180 ${isShown ? "" : "opacity-0"}`}
      >
        <path
          d={path}
          pathLength={1}
          strokeWidth={2}
          style={{ strokeDashoffset: 1 - part, transitionDuration }}
          className="fill-none stroke-ink transition-[stroke-dashoffset] [stroke-dasharray:1]"
        />
        <rect
          x={-size / 2}
          y={-size / 2}
          width={size}
          height={size}
          style={{ translate: `${x}px ${y}px`, transitionDuration }}
          className="fill-ink transition-[translate]"
        />
      </g>
    </>
  );
}

export default DrawnTrip;
