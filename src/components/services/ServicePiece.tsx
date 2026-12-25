import type { CSSProperties, ReactNode } from "react";

const Sheet = { width: 92, height: 62 };
const Flight = 1.62;

function getTiming(isMoving: boolean, delay: number, seconds: number) {
  return isMoving
    ? { transitionDelay: `${delay}s`, transitionDuration: `${seconds}s` }
    : { transitionDuration: "0s" };
}

// A spreadsheet that flies to its place in the system as the line gets to it, and turns into the
// part of the screen that replaces it
function ServicePiece({
  from,
  to,
  phase,
  children,
}: {
  from: [number, number];
  to: [number, number, number, number];
  phase: "before" | "on" | "after";
  children: ReactNode;
}) {
  const isThere = phase !== "before";
  const isMoving = phase === "on";
  // The line needs 6 seconds for all of the drawing
  const start = from[0] * 0.0075;
  const [x, y, width, height] = isThere
    ? to
    : [...from, Sheet.width, Sheet.height];
  const [scaleX, scaleY] = [width / Sheet.width, height / Sheet.height];

  return (
    <>
      <rect
        strokeWidth={1.25}
        style={
          {
            x,
            y,
            width,
            height,
            ...getTiming(isMoving, start, Flight),
          } as CSSProperties
        }
        className="fill-face stroke-edge transition-[x,y,width,height] ease-[cubic-bezier(0.45,0.05,0.55,0.95)]"
      />
      <g
        style={{
          transform: `translate(${x}px, ${y}px) scale(${scaleX}, ${scaleY})`,
          ...getTiming(isMoving, start, Flight),
        }}
        className="transition-transform ease-[cubic-bezier(0.45,0.05,0.55,0.95)]"
      >
        <path
          d="M0 15.5H92M0 31H92M0 46.5H92M31.28 0V62M61.64 0V62"
          strokeWidth={1.25}
          style={getTiming(isMoving, start + 0.55, 0.65)}
          className={`fill-none stroke-edge transition-opacity ${isThere ? "opacity-0" : ""}`}
        />
      </g>
      <g
        style={getTiming(isMoving, start + 1.3, 0.32)}
        className={`transition-opacity ${isThere ? "" : "opacity-0"}`}
      >
        {children}
      </g>
    </>
  );
}

export default ServicePiece;
