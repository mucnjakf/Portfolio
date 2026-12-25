import type { OrderStoryLayer } from "./orderStoryLayer.ts";
import type { OrderStoryStep } from "./orderStoryStep.ts";

/* One order on its way through OrderPoint. Names, routes and rules are the app's own. */
export type OrderStory = {
  layers: OrderStoryLayer[];
  steps: OrderStoryStep[];
};
