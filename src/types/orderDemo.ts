import type { OrderDemoCategory } from "./orderDemoCategory.ts";
import type { OrderDemoItem } from "./orderDemoItem.ts";
import type { OrderDemoOrder } from "./orderDemoOrder.ts";
import type { OrderDemoSale } from "./orderDemoSale.ts";
import type { OrderDemoStatus } from "./orderDemoStatus.ts";

/* What the working model of OrderPoint shows. All of it is made up. */
export type OrderDemo = {
  number: number;
  table: string;
  items: OrderDemoItem[];
  categories: OrderDemoCategory[];
  statuses: OrderDemoStatus[];
  queue: OrderDemoOrder[];
  sales: OrderDemoSale[];
};
