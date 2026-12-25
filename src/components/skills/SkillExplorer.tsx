import { useCallback, useEffect, useRef, useState } from "react";
import SkillCategory from "./SkillCategory.tsx";
import SkillTrail from "./SkillTrail.tsx";
import SkillUses from "./SkillUses.tsx";
import { useLoop } from "../../hooks/useLoop.ts";
import { useMediaQuery } from "../../hooks/useMediaQuery.ts";
import { WorkService } from "../../services/workService.ts";
import type { Skill } from "../../types/skill.ts";

const First = { id: "Frontend Frameworks .NET Blazor", name: ".NET Blazor" };
// Seconds for each skill, and how long it waits once somebody picked one
const Turn = 2.6;
const Wait = 9;

// Every skill that was used leads to the work it was used in. It goes through the main ones on
// screen by itself. "asked" is a skill somebody looks for.
function SkillExplorer({
  skills,
  asked,
}: {
  skills: Skill[];
  asked: { name: string } | null;
}) {
  const area = useRef<HTMLDivElement>(null);
  const left = useRef(0.6);
  const isWide = useMediaQuery("(min-width: 60rem)");
  const [picked, setPicked] = useState(First);
  const [status, setStatus] = useState("");
  const uses = WorkService.getUses(picked.name);
  const names = uses.map((work) => work.name).join(", ");

  const pick = useCallback((id: string, name: string) => {
    left.current = Wait;
    setPicked({ id, name });
    setStatus(
      `${name}: ${WorkService.getUses(name)
        .map((work) => work.name)
        .join(", ")}`,
    );
  }, []);

  useEffect(() => {
    const tag = [
      ...area.current!.querySelectorAll<HTMLElement>("[data-id]"),
    ].find(({ dataset }) => dataset.skill === asked?.name);

    if (asked && tag) {
      pick(tag.dataset.id!, asked.name);
    }
  }, [asked, pick]);

  useLoop(
    area,
    (_, delta) => {
      left.current -= delta;

      if (left.current > 0) {
        return;
      }

      left.current = Turn;

      const seen = [
        ...area.current!.querySelectorAll<HTMLElement>("[data-main]"),
      ].filter((tag) => {
        const { top, bottom } = tag.getBoundingClientRect();

        return top > 150 && bottom < window.innerHeight - 60;
      });
      const at = seen.findIndex((tag) => tag.dataset.id === picked.id);
      const next = seen[(at + 1) % seen.length]?.dataset;

      if (next) {
        setPicked({ id: next.id!, name: next.skill! });
      }
    },
    "-20% 0px",
  );

  return (
    <div
      ref={area}
      className="relative flex flex-col gap-hair lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:items-start xl:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]"
    >
      <div className="cells lg:col-start-1">
        {skills.map((skill, index) => (
          <SkillCategory
            key={skill.category}
            index={index}
            skill={skill}
            picked={picked.id}
            onPick={pick}
          />
        ))}
      </div>

      {/* On phones it stays under the header while the skills go by */}
      <aside
        aria-label="Where a skill was used"
        className="cell sticky top-[calc(var(--spacing-header)+var(--hair))] z-5 order-first bg-paper px-pad pt-3 pb-3.5 lg:relative lg:top-0 lg:z-0 lg:order-none lg:col-start-2 lg:row-start-1 lg:self-stretch lg:p-0"
      >
        <div className="lg:sticky lg:top-[calc(var(--spacing-header)+var(--hair))] lg:px-pad lg:pt-7 lg:pb-8">
          <div className="flex items-baseline justify-between gap-4 lg:mb-5 lg:grid lg:gap-1">
            <p className="text-lg font-medium">{picked.name}</p>
            <p className="text-xs text-graphite">
              In {uses.length} of {WorkService.getCount()} pieces of work
            </p>
          </div>

          <div className="mt-2 flex flex-wrap gap-1.5 lg:mt-0 lg:grid lg:gap-4">
            {WorkService.getGroups().map((group) => (
              <SkillUses
                key={group.title}
                title={group.title}
                works={group.works}
                skill={picked.name}
              />
            ))}
          </div>

          <p
            aria-hidden="true"
            className="mt-1.5 truncate text-2xs leading-[1.4] text-soft lg:hidden"
          >
            {names}
          </p>
          <p role="status" className="sr-only">
            {status}
          </p>
        </div>
      </aside>

      {isWide && <SkillTrail picked={picked.id} uses={uses.length} />}
    </div>
  );
}

export default SkillExplorer;
