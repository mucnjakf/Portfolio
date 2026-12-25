import type { ReactNode } from "react";
import StudioWorkText from "./StudioWorkText.tsx";
import type { StudioWork } from "../../types/studioWork.ts";

// A project of the studio in words. Next to a stage that shows one at a time, its head is a button.
// "others" take turns with it: the open one has room for the longest, so the page keeps its height.
function StudioWorkCase({
  work,
  others,
  stageId,
  isButton,
  isShown,
  onShow,
  children,
}: {
  work: StudioWork;
  others: StudioWork[];
  stageId: string;
  isButton: boolean;
  isShown: boolean;
  onShow: () => void;
  children?: ReactNode;
}) {
  const head = (
    <>
      <span className="flex justify-between gap-4 text-xs font-normal text-graphite">
        <span>{work.name}</span>
        <span>{work.kind}</span>
      </span>
      <span
        className={`text-lg transition-colors ${isShown ? "" : "text-graphite group-hover:text-ink"}`}
      >
        {work.title}
      </span>
    </>
  );
  const spacing =
    "grid gap-4 px-pad pt-8 pb-7 lg:px-[clamp(18px,1.9vw,30px)] w-full text-left";

  return (
    <div
      className={`cell grid lg:col-start-2 ${isShown ? "grid-rows-[auto_1fr]" : "content-start"}`}
    >
      <h4 className="font-medium">
        {isButton ? (
          <button
            type="button"
            aria-expanded={isShown}
            aria-disabled={isShown}
            aria-controls={stageId}
            onClick={onShow}
            className={`group act ${spacing} ${isShown ? "cursor-default" : ""}`}
          >
            {head}
          </button>
        ) : (
          <span className={spacing}>{head}</span>
        )}
      </h4>
      {children}

      {isShown && (
        <div className="grid">
          <StudioWorkText work={work} />
          {others.map((other) => (
            <StudioWorkText key={other.id} work={other} isShown={false} />
          ))}
        </div>
      )}
    </div>
  );
}

export default StudioWorkCase;
