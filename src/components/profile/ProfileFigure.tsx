import { useRef } from "react";
import type { ElementType } from "react";
import { useCount } from "../../hooks/useCount.ts";
import { useSplash } from "../../hooks/useSplash.ts";
import { useStory } from "../../hooks/useStory.ts";

// A number and its marks are counted together. After that the marks move in turn.
function ProfileFigure({
  title,
  description,
  marks: Marks,
}: {
  title: string;
  description: string;
  marks: ElementType;
}) {
  const figure = useRef<HTMLDivElement>(null);
  const splash = useSplash();
  const goal = Number.parseInt(title);
  const count = useCount(figure, goal, splash === "done");
  // The line of the years has one more mark, at its end
  const turns = goal + 1;
  const turn = useStory(
    figure,
    [...Array.from({ length: turns }, () => 3.6 / turns), 2.4],
    { first: 2, isReady: count === goal },
  );

  return (
    <div
      ref={figure}
      className="cell grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 px-pad pt-5 pb-[22px] lg:min-h-32"
    >
      <p className="text-figure font-medium">
        <span className="sr-only">{title}</span>
        <span aria-hidden="true">{title.replace(`${goal}`, `${count}`)}</span>
      </p>
      <p className="text-sm text-soft">{description}</p>

      <svg
        viewBox="0 0 92 56"
        aria-hidden="true"
        className="col-start-2 row-span-2 row-start-1 h-14 w-23 overflow-visible fill-none stroke-ink stroke-[1.5] lg:max-xl:hidden"
      >
        <Marks goal={goal} count={count} turn={turn} />
      </svg>
    </div>
  );
}

export default ProfileFigure;
