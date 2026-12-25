import { useLayoutEffect, useRef } from "react";

// A line from the picked skill to the frame, along it, and to everything the skill was used in.
// Its corners are measured from what it connects, all of it in the same parent, so it holds while
// the page scrolls.
function SkillTrail({ picked, uses }: { picked: string; uses: number }) {
  const trail = useRef<SVGSVGElement>(null);

  useLayoutEffect(() => {
    const area = trail.current!.parentElement!;
    let request = 0;

    const trace = () => {
      const origin = area.getBoundingClientRect();
      const tag = area
        .querySelector("[aria-pressed=true]")!
        .getBoundingClientRect();
      const panel = area.querySelector("aside")!.getBoundingClientRect();
      const marks = [...area.querySelectorAll("[data-used]")].map((mark) =>
        mark.getBoundingClientRect(),
      );
      const x = panel.left - origin.left;
      const y = tag.bottom - origin.top + 3;
      const heights = marks.map(
        (mark) => mark.top + mark.height / 2 - origin.top,
      );
      const ways = [
        `M${tag.left + tag.width / 2 - origin.left} ${y - 3}v3H${x}`,
        `M${x} ${y}V${Math.min(...heights, y)}`,
        `M${x} ${y}V${Math.max(...heights, y)}`,
        ...heights.map(
          (height, index) =>
            `M${x} ${height}H${marks[index].left - origin.left}`,
        ),
      ];

      [...trail.current!.children].forEach((path, index) =>
        path.setAttribute("d", ways[index] ?? ""),
      );
    };

    const update = () => {
      cancelAnimationFrame(request);
      request = requestAnimationFrame(trace);
    };
    const observer = new ResizeObserver(update);

    trace();
    observer.observe(area);
    window.addEventListener("scroll", update, { passive: true });

    return () => {
      cancelAnimationFrame(request);
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, [picked, uses]);

  return (
    <svg
      ref={trail}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-2 size-full overflow-visible fill-none stroke-ink"
    >
      {Array.from({ length: 3 + uses }, (_, index) => (
        <path
          key={`${picked} ${index}`}
          pathLength={1}
          strokeWidth={1.25}
          className={`transition-[stroke-dashoffset] [stroke-dasharray:1] starting:[stroke-dashoffset:1] ${
            index === 0
              ? "duration-240 ease-frame"
              : index < 3
                ? "delay-200 duration-300 ease-frame"
                : "delay-420 duration-160"
          }`}
        />
      ))}
    </svg>
  );
}

export default SkillTrail;
