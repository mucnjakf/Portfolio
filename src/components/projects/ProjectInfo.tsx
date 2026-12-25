import CellLink from "../button/CellLink.tsx";
import TechTags from "../display/TechTags.tsx";
import OrderPointShow from "../orderpoint/OrderPointShow.tsx";
import { DataService } from "../../services/dataService.tsx";
import type { Project } from "../../types/project.ts";

// The main project: its apps at work, and then in words, numbers and links
function ProjectInfo({ project }: { project: Project }) {
  const { name, brow, description, facts, techStack, gallery } = project;
  const { github } = DataService.getProfile().socialLinks;

  return (
    <>
      <OrderPointShow name={name} slides={gallery} />

      {/* The six columns of the tabs above go on, so the lines of the figures meet theirs */}
      <article className="cells lg:grid-cols-6 lg:grid-rows-[auto_1fr_auto]">
        <div className="cell grid content-start gap-3.5 p-pad lg:col-span-2 lg:row-span-3">
          <p className="text-xs text-graphite">{brow}</p>
          <h3 className="text-3xl font-medium">{name}</h3>
          <p className="max-w-[58ch] text-soft">{description}</p>
        </div>

        <dl className="cells grid-cols-2 sm:grid-cols-4 lg:col-span-4">
          {facts.map((fact) => (
            <div
              key={fact.title}
              className="cell grid content-start gap-1.5 px-pad pt-5 pb-[22px]"
            >
              <dt className="order-2 text-sm text-soft">{fact.description}</dt>
              <dd className="text-figure font-medium">{fact.title}</dd>
            </div>
          ))}
        </dl>

        <div className="cell p-pad lg:col-span-4">
          <TechTags tags={techStack} />
        </div>

        <div className="cells sm:grid-cols-2 lg:col-span-4">
          <div className="cell">
            <CellLink
              href={`${github}/${name}`}
              label={`View on GitHub: ${name}`}
            >
              View on GitHub
            </CellLink>
          </div>
          <div className="cell">
            <CellLink href={`${github}/${name}/wiki`}>Read the wiki</CellLink>
          </div>
        </div>
      </article>
    </>
  );
}

export default ProjectInfo;
