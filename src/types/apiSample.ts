/* A request to a project's API, and the answer. Routes and field names are the real ones. */
export type ApiSample = {
  project: string;
  url: string;
  body: unknown;
};
