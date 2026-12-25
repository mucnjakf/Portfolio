import type { OrderDemoState } from "../types/orderDemoState.ts";

/* The guest's, the bar's and the owner's app all show the same order */
export type OrderAppProps = {
  state: OrderDemoState;
  onOpen: (view: OrderDemoState["view"]) => void;
  onAdd: (item: string) => void;
  onPay: () => void;
  onNext: () => void;
};
