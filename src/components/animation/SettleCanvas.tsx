import { useRef } from "react";
import { useCanvas } from "../../hooks/useCanvas.ts";
import { StrandService } from "../../services/strandService.ts";
import type { Strand } from "../../types/strand.ts";

// How many lines settle at each step
const Settling = [4, 4, 3, 2, 2, 1];
const Strands = StrandService.make(16, 40);
const StepOf = Settling.flatMap((count, step) =>
  Array.from({ length: count }, () => step),
);
const Steps = 110;
const Foot = 6;

// Tangled lines that settle on the line below them, some at every step. "ends" are the places
// where the steps end, as parts of the width.
function SettleCanvas({
  ends,
  className = "",
}: {
  ends: number[];
  className?: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useCanvas(canvas, ({ pen, width, height, colour, seconds }) => {
    const floor = height - Foot;

    const place = (strand: Strand, end: number, at: number) => {
      const [along, across] = StrandService.stray(strand, at, seconds);
      const loose = 1 - at * 0.35;
      const from = floor * (0.92 - strand.start * 0.86);
      const y =
        from +
        (floor - from) * at * at * (3 - 2 * at) +
        across * loose * height * 0.36;

      return [
        -14 + (end + 14) * at + along * loose * Math.min(end, 420) * 0.17,
        // It turns back softly before the line it settles on
        Math.max(4, floor + 14 - Math.hypot(floor - y, 14)),
      ] as const;
    };

    pen.clearRect(0, 0, width, height);
    pen.lineJoin = "round";
    pen.lineWidth = 1.25;
    pen.strokeStyle = colour("edge");
    pen.fillStyle = colour("ink");

    Strands.forEach((strand, index) => {
      const end = (ends[StepOf[index]] ?? 1) * width;

      pen.beginPath();
      for (let step = 0; step <= Steps; step++) {
        pen.lineTo(...place(strand, end, step / Steps));
      }
      pen.stroke();

      // A square rides along it, and melts into the line
      const ride =
        (((seconds * strand.speed + strand.offset) % 1) * width) / end;
      const [x, y] = place(strand, end, Math.min(ride, 1));
      const size = Math.min(Math.max((floor - y) / 3, 0), 6);

      pen.fillRect(x - size / 2, y - size / 2, size, size);
    });

    pen.strokeStyle = colour("ink");
    pen.lineWidth = 1.5;
    pen.beginPath();
    pen.moveTo((ends[0] ?? 1) * width, floor);
    pen.lineTo(width, floor);
    pen.stroke();
  });

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    />
  );
}

export default SettleCanvas;
