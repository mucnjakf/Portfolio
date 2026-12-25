export type OrderStoryStep = {
  verb: string;
  path: string;
  code: string;
  handler: string;
  tasks: string[][];
  /* What the four layers say while the request passes */
  reports: string[];
  answer: string;
  state: string;
  milestone: string;
};
