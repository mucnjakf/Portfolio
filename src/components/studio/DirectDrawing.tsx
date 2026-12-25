import { useRef } from "react";
import { useStory } from "../../hooks/useStory.ts";

const Start = -1;
const Goal = 3;
const Panes = [0, 1, 2];
// A request goes through three layers and loses something at each of them. Without the layers it
// arrives as it was.
const Beats = [
  { seconds: 0.9, isLayered: true, at: Start },
  { seconds: 0.9, isLayered: true, at: 0 },
  { seconds: 0.9, isLayered: true, at: 1 },
  { seconds: 0.9, isLayered: true, at: 2 },
  { seconds: 1.6, isLayered: true, at: Goal },
  { seconds: 1, isLayered: false, at: Goal },
  { seconds: 0.7, isLayered: false, at: Start },
  { seconds: 4.5, isLayered: false, at: Goal, isWhole: true },
];
const Places: Record<number, string> = {
  [Start]: "var(--spacing-pad)",
  [Goal]: "calc(100cqw - var(--spacing-pad) - 14px)",
};

// From you to the code: with layers between, and without them
function DirectDrawing({ note }: { note: string }) {
  const drawing = useRef<HTMLDivElement>(null);
  const moment = useStory(
    drawing,
    Beats.map((beat) => beat.seconds),
  );
  const { isLayered, at, isWhole = false } = Beats[Math.max(moment, 0)];
  const isMoving = at !== Start;

  return (
    <div
      ref={drawing}
      aria-hidden="true"
      className="[container-type:inline-size] cell h-[220px] overflow-clip bg-raise text-sm leading-6 font-medium"
    >
      <p className="flex justify-between px-pad pt-12">
        <span>You</span>
        <span>The code</span>
      </p>

      <span
        className={`absolute inset-x-0 top-[calc(98px-0.5*var(--hair))] border-t transition-colors duration-480 ${isLayered ? "border-edge" : "border-ink"}`}
      />

      {Panes.map((pane) => (
        <svg
          key={pane}
          viewBox="0 0 34 88"
          width="34"
          height="88"
          strokeWidth="1.25"
          strokeLinejoin="round"
          style={{ left: `calc(${33 + pane * 17}% - 17px)` }}
          className="absolute top-[54px] z-1 overflow-visible"
        >
          <path
            d="M1 23L33 1V65L1 87Z"
            strokeDasharray="3 4"
            className="fill-none stroke-edge"
          />
          <path
            d="M1 23L33 1V65L1 87Z"
            style={{
              transitionDelay: `${pane * 140}ms, ${pane * 140}ms, ${pane === at ? 260 : 0}ms`,
            }}
            className={`stroke-graphite transition-[opacity,translate,fill] duration-[320ms,480ms,140ms] ease-frame ${
              isLayered ? "" : "translate-y-3 opacity-0"
            } ${isLayered && pane === at ? "fill-ink" : "fill-face"}`}
          />
        </svg>
      ))}

      <span
        style={{ translate: `${Places[Goal]} 0` }}
        className="absolute top-[91px] left-0 size-3.5 bg-raise shadow-[inset_0_0_0_1.25px_var(--color-ink)]"
      />
      <span
        style={{
          translate: `${Places[at] ?? `calc(${33 + at * 17}cqw - 7px)`} 0`,
          scale: !isMoving || isWhole ? 1 : at === Goal ? 0.32 : 1 - at * 0.24,
        }}
        className={`absolute top-[91px] left-0 size-3.5 bg-ink ease-frame ${
          !isMoving
            ? ""
            : isWhole
              ? "transition-[translate] duration-900"
              : "transition-[translate,scale] delay-[0ms,300ms] duration-[620ms,0ms]"
        }`}
      />

      <p className="absolute bottom-7 left-pad text-lg">{note}</p>
    </div>
  );
}

export default DirectDrawing;
