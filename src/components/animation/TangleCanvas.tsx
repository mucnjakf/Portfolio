import { useRef } from "react";
import { useCanvas } from "../../hooks/useCanvas.ts";
import { useMediaQuery } from "../../hooks/useMediaQuery.ts";
import { useSplash } from "../../hooks/useSplash.ts";
import { MotionService } from "../../services/motionService.ts";
import { StrandService } from "../../services/strandService.ts";
import type { Strand } from "../../types/strand.ts";

const Strands = StrandService.make(12);
const Steps = 96;

function mix(from: number, to: number, at: number) {
  return from + (to - from) * at;
}

// Tangled lines from the edge of the window to the logo. They fan out from one line after the
// splash, and straighten out as the page scrolls on.
function TangleCanvas({ className = "" }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const calm = useRef(1);
  const isWide = useMediaQuery("(min-width: 60rem)");
  const splash = useSplash();
  const isShut = splash === "" || splash === "play";

  useCanvas(canvas, ({ pen, width, height, colour, seconds, delta }) => {
    const box = canvas.current!.getBoundingClientRect();
    const logo = document.getElementById("hero-logo")!.getBoundingClientRect();
    const end = {
      x: logo.left + logo.width / 2 - box.left,
      y: logo.top + logo.height / 2 - box.top,
    };

    calm.current = isShut ? 1 : calm.current * Math.exp(-delta * 3.2);
    if (calm.current < 0.002 || MotionService.isStill()) {
      calm.current = 0;
    }

    const loose =
      1 - Math.max(calm.current, Math.min(window.scrollY / (height * 0.8), 1));

    const place = (strand: Strand, at: number): [number, number] => {
      const [along, across] = StrandService.stray(strand, at, seconds);
      const start = mix(strand.start, 0.5, calm.current);
      const drawn = Math.max(at * at * (3 - 2 * at), calm.current);

      return isWide
        ? [
            mix(-20, end.x, at) + along * loose * width * 0.09,
            mix(height * (0.06 + start * 0.88), end.y, drawn) +
              across * loose * height * 0.27,
          ]
        : [
            mix(width * (start * 1.2 - 0.1), end.x, drawn) +
              across * loose * width * 0.3,
            mix(-20, end.y, at) + along * loose * height * 0.08,
          ];
    };

    pen.clearRect(0, 0, width, height);
    pen.strokeStyle = colour("edge");
    pen.fillStyle = colour("graphite");
    pen.lineWidth = 1.25;
    pen.lineJoin = "round";

    for (const strand of Strands) {
      pen.beginPath();
      for (let step = 0; step <= Steps; step++) {
        pen.lineTo(...place(strand, step / Steps));
      }
      pen.stroke();

      const [x, y] = place(
        strand,
        (seconds * strand.speed + strand.offset) % 1,
      );
      pen.fillRect(x - 3, y - 3, 6, 6);
    }
  });

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    />
  );
}

export default TangleCanvas;
