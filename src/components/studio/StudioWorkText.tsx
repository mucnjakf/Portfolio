import ArrowLink from "../button/ArrowLink.tsx";
import type { StudioWork } from "../../types/studioWork.ts";

// What a project is and what came of it, over the whole height there is. One that isn't shown only
// keeps its room.
function StudioWorkText({
  work,
  isShown = true,
}: {
  work: StudioWork;
  isShown?: boolean;
}) {
  return (
    <div
      className={`col-start-1 row-start-1 grid grid-rows-[auto_1fr_auto] px-pad pb-7 lg:px-[clamp(18px,1.9vw,30px)] ${isShown ? "" : "invisible"}`}
    >
      <p className="text-base text-soft">{work.description}</p>

      <dl className="mt-8 grid auto-rows-fr">
        {work.results.map((result) => (
          <div
            key={result.text}
            className="grid grid-cols-[92px_1fr] content-center items-baseline gap-3.5 border-t border-rule py-2.5"
          >
            <dt className="order-2 text-sm text-soft">{result.text}</dt>
            <dd className="text-xl font-medium">{result.figure}</dd>
          </div>
        ))}
      </dl>

      <ArrowLink text="Read the case study" href={work.url} className="mt-6" />
    </div>
  );
}

export default StudioWorkText;
