import type { Work } from "./work.ts";

/* Where else a skill was used, besides the tech stacks that have its name */
export type SkillLink = {
  skill: string;
  /* Technologies that aren't used without it */
  technologies?: string[];
  /* Contracts and projects that used it, by their names */
  works?: string[];
  /* Kinds of work that always use it */
  kinds?: Work["kind"][];
};
