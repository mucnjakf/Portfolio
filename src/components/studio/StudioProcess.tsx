import SettleCanvas from "../animation/SettleCanvas.tsx";
import { useMediaQuery } from "../../hooks/useMediaQuery.ts";
import type { StudioProcessStep } from "../../types/studioProcessStep.ts";

// Fewer loose lines after every step
function StudioProcess({ steps }: { steps: StudioProcessStep[] }) {
  const isRow = useMediaQuery("(min-width: 40rem)");
  const isWide = useMediaQuery("(min-width: 77.5rem)");
  const columns = isWide ? steps.length : 3;
  const ends = steps.map((_, index) =>
    isRow ? Math.min((index + 1) / columns, 1) : 0.4 + 0.12 * index,
  );

  return (
    <div className="band">
      <div className="cell h-[clamp(170px,19vw,280px)]">
        <SettleCanvas
          ends={ends}
          className="absolute inset-x-0 top-0 z-2 h-[calc(100%+6px+0.5*var(--hair))] w-full"
        />
      </div>

      <ol className="cells sm:grid-cols-3 xl:grid-cols-6">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="cell grid content-start gap-2 px-pad py-5 max-sm:grid-cols-[34px_1fr] sm:py-pad xl:px-[clamp(16px,1.6vw,26px)] xl:pt-6 xl:pb-[34px] xl:first:pl-pad"
          >
            <span
              aria-hidden="true"
              className="text-xs text-graphite tabular-nums max-sm:row-span-2 max-sm:leading-[26px]"
            >
              {index + 1}
            </span>
            <h4 className="text-lg font-medium">{step.title}</h4>
            <p className="max-w-[44ch] text-sm leading-normal text-soft">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default StudioProcess;
