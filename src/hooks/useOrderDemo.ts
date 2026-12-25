import { useRef, useState } from "react";
import type { RefObject } from "react";
import { useLoop } from "./useLoop.ts";
import { MotionService } from "../services/motionService.ts";
import { OrderDemoService } from "../services/orderDemoService.ts";
import type { OrderDemoState } from "../types/orderDemoState.ts";

// What the model does by itself: seconds, and then the button it presses. The last one starts over.
const Script = [
  { seconds: 1.7, button: "cocktails" },
  { seconds: 1.25, button: "aperol" },
  { seconds: 0.95, button: "mojito" },
  { seconds: 1.15, button: "cart" },
  { seconds: 2, button: "pay" },
  { seconds: 2.9, button: "next" },
  { seconds: 2.4, button: "next" },
  { seconds: 3, button: "next" },
  { seconds: 4.2, button: "" },
];
// A finger shows where it presses, just before it does
const Press = 0.43;
// The model is a visitor's for this long after their last press, and the bar answers them by itself
const Idle = 14;
const Answer = 3;

// One order of the working model of OrderPoint, which all of its apps show
export function useOrderDemo(target: RefObject<Element | null>) {
  const [state, setState] = useState(() =>
    MotionService.isReduced()
      ? OrderDemoService.getStill()
      : OrderDemoService.getEmpty(),
  );
  const step = useRef(0);
  const left = useRef(Script[0].seconds);
  const idle = useRef(0);

  useLoop(target, (_, delta) => {
    left.current -= delta;

    if (idle.current > 0) {
      idle.current -= delta;

      if (idle.current <= 0) {
        step.current = 0;
        left.current = Script[0].seconds;
        setState(OrderDemoService.getEmpty());
      } else if (left.current <= 0) {
        left.current = Answer;
        setState(OrderDemoService.next);
      }
      return;
    }

    const { button } = Script[step.current];

    if (button && left.current <= 0 && left.current + delta > 0) {
      setState((last) => ({ ...last, tap: button }));
    }

    if (left.current <= (button ? -Press : 0)) {
      step.current = (step.current + 1) % Script.length;
      left.current = Script[step.current].seconds;
      setState((last) =>
        button
          ? OrderDemoService.press(last, button)
          : OrderDemoService.getEmpty(),
      );
    }
  });

  const act = (change: (state: OrderDemoState) => OrderDemoState) => {
    idle.current = Idle;
    left.current = Answer;
    setState((last) => change({ ...last, tap: "" }));
  };

  return {
    state,
    // Somebody touches the model, wherever that is
    take: () => act((last) => last),
    actions: {
      onOpen: (view: OrderDemoState["view"]) =>
        act((last) => OrderDemoService.open(last, view)),
      onAdd: (item: string) => act((last) => OrderDemoService.add(last, item)),
      onPay: () => act(OrderDemoService.pay),
      onNext: () => act(OrderDemoService.next),
    },
  };
}
