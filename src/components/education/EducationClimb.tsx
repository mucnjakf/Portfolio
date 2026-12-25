import { useEffect, useLayoutEffect, useRef, useState } from "react";
import DrawnLabel from "../drawing/DrawnLabel.tsx";
import { useLoop } from "../../hooks/useLoop.ts";
import { useMediaQuery } from "../../hooks/useMediaQuery.ts";
import { useMotion } from "../../hooks/useMotion.ts";
import { DateService } from "../../services/dateService.ts";
import { WayService } from "../../services/wayService.ts";
import type { Point } from "../../types/point.ts";

// Seconds of the climb, and of the rest at the top
const Climb = 5.5;
const Rest = 5.5;

// The small chart of phones: its first level, its last one, and where its years begin
const Low = 116;
const High = 28;
const Start = 18;

// One line, a step up with every school. On wide screens it goes along the upper edges of the
// schools' cells and up their sides, on phones it is a small chart over them. "ranges" are the
// schools' years, the oldest first.
function EducationClimb({ ranges }: { ranges: string[] }) {
  const drawing = useRef<SVGSVGElement>(null);
  const line = useRef<SVGPathElement>(null);
  const head = useRef<SVGRectElement>(null);
  const [{ width, steps }, setPlace] = useState<{
    width: number;
    steps: Point[];
  }>({ width: 0, steps: [] });
  const { still } = useMotion();
  const isWide = useMediaQuery("(min-width: 60rem)");

  useLayoutEffect(() => {
    const area = drawing.current!.parentElement!;
    const measure = () => {
      const sheet = area.getBoundingClientRect();

      if (isWide) {
        const steps = [...area.querySelectorAll("article")]
          .map((school) => school.getBoundingClientRect())
          .map((box): Point => [box.left - sheet.left, box.top - sheet.top]);

        setPlace({ width: sheet.width, steps: steps.reverse() });

        return;
      }

      const years = ranges.map((range) => Number(range.slice(0, 4)));
      const first = years[0];
      const last = new Date().getFullYear() + 1;

      setPlace({
        width: sheet.width,
        steps: years.map((year, index) => [
          Start + ((year - first) / (last - first)) * (sheet.width - Start),
          Low - (index * (Low - High)) / Math.max(years.length - 1, 1),
        ]),
      });
    };
    const observer = new ResizeObserver(measure);

    measure();
    observer.observe(area);

    return () => observer.disconnect();
  }, [isWide, ranges]);

  // From the sheet's left side to its right one
  const way: Point[] = [[0, steps[0]?.[1] ?? 0]];

  steps.forEach(([x, y]) => way.push([x, way.at(-1)![1]], [x, y]));
  way.push([width, way.at(-1)![1]]);

  const length = WayService.getLength(way);
  const path = WayService.getPath(way);

  const put = (part: number) => {
    const [x, y] = WayService.getPlace(way, part * length);

    line.current!.style.strokeDashoffset = `${1 - part}`;
    head.current!.style.translate = `${x}px ${y}px`;
  };

  useEffect(() => {
    if (still) {
      put(1);
    }
  });

  useLoop(
    drawing,
    (seconds) => {
      const part = Math.min((seconds % (Climb + Rest)) / Climb, 1);

      put(part * part * (3 - 2 * part));
    },
    "-20% 0px",
  );

  return (
    <svg
      ref={drawing}
      aria-hidden="true"
      className="pointer-events-none relative z-10 h-[150px] w-full overflow-visible lg:absolute lg:inset-0 lg:h-full"
    >
      <path d={path} strokeWidth="1.25" className="fill-none stroke-edge" />
      <path
        ref={line}
        d={path}
        pathLength={1}
        strokeWidth="1.5"
        strokeDasharray="1 2"
        strokeDashoffset="1"
        className="fill-none stroke-ink"
      />
      {!isWide &&
        steps.map(([x, y], index) => (
          <DrawnLabel
            key={ranges[index]}
            x={x + (index ? 10 : 0)}
            y={y + 23}
            lines={[DateService.format(ranges[index])]}
            isNote
          />
        ))}
      <rect
        ref={head}
        x="-5"
        y="-5"
        width="10"
        height="10"
        className="fill-ink"
      />
    </svg>
  );
}

export default EducationClimb;
