import type { Bill } from "./bill.ts";

/* What the drawing of BillTracker shows. All of it is made up. */
export type Billing = {
  start: { earned: number; bills: number };
  trend: number[];
  products: { name: string; price: number; sold: number }[];
  bills: Bill[];
};
