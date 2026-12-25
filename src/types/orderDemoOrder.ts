import type { OrderDemoLine } from "./orderDemoLine.ts";

export type OrderDemoOrder = {
  number: number;
  table: string;
  ago: string;
  lines: OrderDemoLine[];
};
