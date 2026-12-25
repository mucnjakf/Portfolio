import type { ProjectFact } from "./projectFact.ts";
import type { ProjectGallerySlide } from "./projectGallerySlide.ts";
import type { ProjectTechStack } from "./projectTechStack.ts";

export type Project = {
  name: string;
  brow: string;
  year: number;
  description: string;
  facts: ProjectFact[];
  techStack: ProjectTechStack[];
  gallery: ProjectGallerySlide[];
};
