import OtherProjects from "./OtherProjects.tsx";
import ProjectInfo from "./ProjectInfo.tsx";
import CellLink from "../button/CellLink.tsx";
import SectionHead from "../typography/SectionHead.tsx";
import { DataService } from "../../services/dataService.tsx";

function ProjectsSection() {
  const { github } = DataService.getProfile().socialLinks;

  return (
    <section id="projects" aria-labelledby="projects-title" className="band">
      <SectionHead
        id="projects-title"
        title="Projects"
        description="A selection of personal and independent builds."
      />

      {DataService.getProjects().map((project) => (
        <ProjectInfo key={project.name} project={project} />
      ))}

      <SectionHead
        isPart
        title="Other projects"
        description="Smaller builds and earlier work, from API deep-dives to full-stack apps."
      />

      <OtherProjects projects={DataService.getOtherProjects()} />

      <div className="cell">
        <CellLink href={github} label="More on GitHub" className="py-pad">
          <span>
            <strong className="mb-1 block text-xl">More on GitHub</strong>
            <span className="block max-w-[62ch] font-normal text-soft">
              Explore all repositories, contributions, and open-source work
              directly on my GitHub profile.
            </span>
          </span>
          <span className="ml-auto whitespace-nowrap max-sm:sr-only">
            Visit GitHub
          </span>
        </CellLink>
      </div>
    </section>
  );
}

export default ProjectsSection;
