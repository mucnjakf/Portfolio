import TechTags from "../display/TechTags.tsx";
import { DateService } from "../../services/dateService.ts";
import type { ExperienceProject } from "../../types/experienceProject.ts";

// One contract in words. While it is read, or pointed at on the chart, a line runs down its side.
function ExperienceJob({
  id,
  project,
  isOn,
}: {
  id: string;
  project: ExperienceProject;
  isOn: boolean;
}) {
  return (
    <article id={id} className="cell grid gap-2.5 px-pad pt-[26px] pb-[30px]">
      <span
        aria-hidden="true"
        className={`absolute inset-y-0 -left-hair w-0.5 origin-top bg-ink transition-[scale] duration-240 ease-frame ${isOn ? "" : "scale-y-0"}`}
      />
      <p className="text-xs text-graphite">
        {DateService.format(project.dateRange)}
      </p>
      <h4 className="text-lg font-medium">{project.name}</h4>
      <p className="max-w-[70ch] text-soft">{project.description}</p>
      <TechTags tags={project.techStack} className="mt-1.5" />
    </article>
  );
}

export default ExperienceJob;
