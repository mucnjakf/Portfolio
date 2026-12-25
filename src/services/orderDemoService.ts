import { DataService } from "./dataService.tsx";
import type { OrderDemoLine } from "../types/orderDemoLine.ts";
import type { OrderDemoState } from "../types/orderDemoState.ts";

const { items, number, table, statuses } = DataService.getOrderDemo();
const Empty: OrderDemoState = {
  view: "menu",
  cart: {},
  order: null,
  status: -1,
  times: [],
  tap: "",
};

function getTime() {
  return new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

// The rules of the working model of OrderPoint. Every one takes a state and returns the next.
export const OrderDemoService = {
  getEmpty: () => {
    return Empty;
  },

  // An order on its way, for where nothing moves
  getStill: () => {
    return ["aperol", "mojito", "pay", "next", "next"].reduce(
      OrderDemoService.press,
      Empty,
    );
  },

  getLines: ({ cart }: OrderDemoState): OrderDemoLine[] => {
    return items
      .filter((item) => cart[item.id])
      .map((item) => ({ ...item, count: cart[item.id] }));
  },

  getTotal: (lines: OrderDemoLine[]) => {
    return lines.reduce((sum, line) => sum + line.price * line.count, 0);
  },

  open: (
    state: OrderDemoState,
    view: OrderDemoState["view"],
  ): OrderDemoState => {
    return { ...state, view, tap: "" };
  },

  add: (state: OrderDemoState, item: string): OrderDemoState => {
    const cart = { ...state.cart, [item]: (state.cart[item] ?? 0) + 1 };

    return { ...state, cart, tap: "" };
  },

  pay: (state: OrderDemoState): OrderDemoState => {
    const lines = OrderDemoService.getLines(state);

    return {
      ...Empty,
      view: "track",
      order: { number, table, ago: "Placed just now", lines },
      status: 0,
      times: [getTime()],
    };
  },

  // The bar takes the order one step further
  next: (state: OrderDemoState): OrderDemoState => {
    if (!state.order || state.status === statuses.length - 1) {
      return state;
    }

    return {
      ...state,
      status: state.status + 1,
      times: [...state.times, getTime()],
      tap: "",
    };
  },

  // What the model does when it presses one of its buttons by itself
  press: (state: OrderDemoState, button: string): OrderDemoState => {
    switch (button) {
      case "cocktails":
        return OrderDemoService.open(state, "cocktails");
      case "cart":
        return OrderDemoService.open(state, "pay");
      case "pay":
        return OrderDemoService.pay(state);
      case "next":
        return OrderDemoService.next(state);
      default:
        return OrderDemoService.add(state, button);
    }
  },
};
