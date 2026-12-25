import { DataService } from "./dataService.tsx";
import type { Work } from "../types/work.ts";
import type { WorkGroup } from "../types/workGroup.ts";

const Links = new Map(
  DataService.getSkillLinks().map((link) => [link.skill, link]),
);
const Contracts = DataService.getExperience().flatMap((experience) =>
  experience.projects.map((project): Work => ({
    name: project.name,
    kind: "contract",
    note: experience.company,
    technologies: project.techStack.map((technology) => technology.name),
  })),
);
const StudioWorks = DataService.getStudio().works.map((work): Work => ({
  name: work.name,
  kind: "studio",
  note: work.kind,
  technologies: work.technologies,
}));
const Projects = [
  ...DataService.getProjects(),
  ...DataService.getOtherProjects(),
].map((project): Work => ({
  name: project.name,
  kind: "project",
  note: `${project.year}`,
  technologies: project.techStack.map((technology) => technology.name),
}));
const Groups: WorkGroup[] = [
  { title: "Contracts", works: Contracts },
  { title: "Studio", works: StudioWorks },
  { title: "Projects", works: Projects },
];
const Works = Groups.flatMap((group) => group.works);

export const WorkService = {
  getGroups: () => {
    return Groups;
  },

  getCount: () => {
    return Works.length;
  },

  // By its name in the tech stack, or by what skillLinks.json says about it
  isUsed: (skill: string, work: Work) => {
    const link = Links.get(skill);

    return (
      work.technologies.some(
        (technology) =>
          technology === skill || link?.technologies?.includes(technology),
      ) ||
      !!link?.works?.includes(work.name) ||
      !!link?.kinds?.includes(work.kind)
    );
  },

  // The work a skill was used in
  getUses: (skill: string) => {
    return Works.filter((work) => WorkService.isUsed(skill, work));
  },
};
