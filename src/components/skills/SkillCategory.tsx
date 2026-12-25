import SkillGlyph from "./SkillGlyph.tsx";
import SkillTag from "./SkillTag.tsx";
import type { Skill } from "../../types/skill.ts";

function SkillCategory({
  index,
  skill,
  picked,
  onPick,
}: {
  index: number;
  skill: Skill;
  picked: string;
  onPick: (id: string, name: string) => void;
}) {
  const { category, sections } = skill;

  return (
    <div className="cell grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-5 gap-y-[18px] px-pad pt-[22px] pb-[26px] lg:grid-cols-[64px_minmax(0,1fr)] lg:items-start lg:gap-x-6 lg:pt-7 lg:pb-8 xl:grid-cols-[64px_118px_minmax(0,1fr)] xl:gap-6">
      <SkillGlyph index={index} isOn={picked.startsWith(`${category} `)} />

      <h3 className="text-lg font-medium lg:self-center xl:self-start xl:pt-3.5">
        {category}
      </h3>

      <div className="col-span-full grid gap-[18px] xl:col-span-1 xl:col-start-3 xl:pt-3">
        {sections.map((section) => (
          <div
            key={section.title}
            className="grid gap-[9px] sm:grid-cols-[170px_minmax(0,1fr)] sm:items-baseline lg:grid-cols-[150px_minmax(0,1fr)] xl:grid-cols-[160px_minmax(0,1fr)]"
          >
            <h4 className="text-xs text-graphite">{section.title}</h4>
            <ul className="flex flex-wrap gap-1.5 pointer-coarse:gap-x-2 pointer-coarse:gap-y-2.5">
              {section.skills.map(({ name, highlight }) => {
                const id = `${category} ${section.title} ${name}`;

                return (
                  <SkillTag
                    key={name}
                    id={id}
                    name={name}
                    isMain={highlight}
                    isPicked={id === picked}
                    onPick={() => onPick(id, name)}
                  />
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SkillCategory;
