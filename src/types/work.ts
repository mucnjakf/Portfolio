/* A contract or a project, as something a skill was used in */
export type Work = {
  name: string;
  kind: "contract" | "studio" | "project";
  /* The company of a contract, the kind of a studio project, the year of a project */
  note: string;
  technologies: string[];
};
