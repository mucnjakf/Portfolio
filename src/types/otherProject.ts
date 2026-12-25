import type { ProjectTechStack } from "./projectTechStack.ts";

export type OtherProject = {
  name: string;
  brow: string;
  year: number;
  description: string;
  techStack: ProjectTechStack[];
};
