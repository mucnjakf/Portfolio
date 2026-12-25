import type { SearchAction } from "./searchAction.ts";

/* Something the search can find: a link, an action, or a skill to show */
export type SearchEntry = {
  name: string;
  place: string;
  /* Searched, and quoted under the name */
  text?: string;
  /* Searched only */
  words?: string;
  href?: string;
  action?: SearchAction;
  skill?: string;
};
