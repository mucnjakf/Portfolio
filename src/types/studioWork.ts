import type { StudioWorkResult } from "./studioWorkResult.ts";

export type StudioWork = {
  /* What it is shown with: working models, or the recording of a website */
  id: "system" | "app" | "website";
  name: string;
  kind: string;
  title: string;
  description: string;
  results: StudioWorkResult[];
  /* From its case study. The skills count them. */
  technologies: string[];
  url: string;
  /* How long it is shown before the next one */
  seconds: number;
};
