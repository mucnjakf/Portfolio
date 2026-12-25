import { WorkService } from "../../services/workService.ts";
import type { Work } from "../../types/work.ts";

// A list of work, with a full square by everything a skill was used in. On phones only the squares
// are shown.
function SkillUses({
  title,
  works,
  skill,
}: {
  title: string;
  works: Work[];
  skill: string;
}) {
  return (
    <div>
      <p className="mb-1 text-xs text-graphite max-lg:hidden">{title}</p>
      <ul className="flex gap-1.5 lg:grid lg:gap-0">
        {works.map((work) => {
          const isUsed = WorkService.isUsed(skill, work);

          return (
            <li
              key={work.name}
              className={`text-xs transition-colors lg:grid lg:min-h-[27px] lg:grid-cols-[9px_minmax(0,1fr)_auto] lg:items-center lg:gap-3 ${isUsed ? "text-ink" : "text-graphite"}`}
            >
              <span
                data-used={isUsed || undefined}
                className={`block size-[9px] transition-shadow ${
                  isUsed
                    ? "shadow-[inset_0_0_0_5px_var(--color-ink)]"
                    : "shadow-[inset_0_0_0_1.25px_var(--color-edge)]"
                }`}
              />
              <span className="py-1 leading-[1.3] max-lg:sr-only">
                {work.name}
              </span>
              <span className="text-2xs text-graphite max-xl:hidden">
                {work.note}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default SkillUses;
