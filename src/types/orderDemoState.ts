import type { OrderDemoOrder } from "./orderDemoOrder.ts";

/* Where the order of the working model is right now */
export type OrderDemoState = {
  view: "menu" | "cocktails" | "pay" | "track";
  /* How many of each item */
  cart: Record<string, number>;
  order: OrderDemoOrder | null;
  status: number;
  /* When the order got to each status */
  times: string[];
  /* The button the model is about to press by itself, "" for none */
  tap: string;
};
