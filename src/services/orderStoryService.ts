import { DataService } from "./dataService.tsx";
import type { OrderScene } from "../types/orderScene.ts";

const { layers, steps } = DataService.getOrderStory();
const Spans = ["span-0", "span-1", "span-2", "span-3"];

// Before the order is sent
const Start: OrderScene = {
  seconds: 1.4,
  layer: -1,
  lit: [],
  reports: layers.map((layer) => layer.report),
  step: 0,
  settled: -1,
  shown: -1,
};

// Every change of the order goes down through the layers, and the answer comes back up
function tell() {
  const scenes: OrderScene[] = [];
  let last = Start;

  steps.forEach((step, index) => {
    const isLast = index === steps.length - 1;
    // What the database has written stays lit
    const written = index ? ["row"] : [];
    const row = isLast ? ["row", "stock"] : ["row"];

    const add = (
      layer: number,
      seconds: number,
      lit: string[],
      report?: string,
      changes: Partial<OrderScene> = {},
    ) => {
      const reports = last.reports.map((said, i) =>
        i === layer && report ? report : said,
      );

      last = { ...last, ...changes, layer, seconds, lit, reports };
      scenes.push(last);
    };

    add(0, 0.8, [...written, index ? "act" : "pay"], step.reports[0], {
      step: index,
    });

    add(1, 0.34, [...written, "call"], step.reports[1]);
    [0, 1, 2, 3, 4].forEach((i) => add(1, 0.11, [...written, `pipe-${i}`]));
    [0, 1, 2, 3].forEach((i) => add(1, 0.23, [...written, `do-${i}`]));

    add(2, 0.52, [...written, "ways"], step.reports[2]);
    add(
      2,
      0.62,
      [...written, "ways", "ring-0", "ring-1", "ring-2"],
      step.reports[2],
      { settled: index },
    );

    Spans.forEach((_, i) =>
      add(
        3,
        0.12,
        [...row, ...Spans.slice(0, i + 1), "run-0"],
        step.reports[3],
      ),
    );
    add(3, 0.3, [...row, ...Spans, "run-0"]);
    add(3, 0.3, [...row, ...Spans, "run-1"]);
    add(3, 0.7, [...row, ...Spans, "run-3"]);

    add(0, 1.7, [...row, ...Spans, "news", "new"], step.answer, {
      shown: index,
    });
    add(-1, isLast ? 2.6 : 1, [...row, ...Spans]);
  });

  return [...scenes, Start];
}

export const OrderStoryService = {
  getStart: () => {
    return Start;
  },

  getScenes: () => {
    return tell();
  },
};
