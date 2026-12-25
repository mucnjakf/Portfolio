import type { CSSProperties } from "react";
import LogoImage from "../display/LogoImage.tsx";
import TechTags from "../display/TechTags.tsx";
import { DateService } from "../../services/dateService.ts";
import type { Education } from "../../types/education.ts";
import AlgebraLogo from "../../assets/education/algebra.jpg";
import FbMesLogo from "../../assets/education/fbmes.jpg";

const SchoolMap: Record<string, string> = {
  Algebra: AlgebraLogo,
  Fran: FbMesLogo,
};

// A step of the stairs. "area" is its place in their grid.
function EducationSchool({
  school,
  area,
}: {
  school: Education;
  area: string;
}) {
  const [name, place] = school.institution.split(" · ");
  const key = Object.keys(SchoolMap).find((start) => name.startsWith(start));

  return (
    <article
      style={{ "--area": area } as CSSProperties}
      className="cell grid content-start gap-3.5 p-pad lg:pt-[30px] lg:pb-11 lg:[grid-area:var(--area)]"
    >
      {key && <LogoImage src={SchoolMap[key]} alt={`${name} logo`} />}
      <p className="text-sm text-graphite">
        {DateService.format(school.dateRange)}
      </p>
      <h3 className="text-xl font-medium">{school.degree}</h3>
      <p className="-mt-1.5 grid gap-[3px] text-soft">
        {name} <span className="text-xs text-graphite">{place}</span>
      </p>
      <TechTags
        tags={school.description
          .split(" · ")
          .map((subject) => ({ name: subject }))}
      />
    </article>
  );
}

export default EducationSchool;
