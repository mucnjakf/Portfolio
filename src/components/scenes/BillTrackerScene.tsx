import { useRef } from "react";
import SceneButton from "./SceneButton.tsx";
import SoldProduct from "./SoldProduct.tsx";
import { useEntries } from "../../hooks/useEntries.ts";
import { useSmooth } from "../../hooks/useSmooth.ts";
import { DataService } from "../../services/dataService.tsx";
import { FormatService } from "../../services/formatService.ts";
import type { BillLine } from "../../types/billLine.ts";

const { bills, products, start, trend } = DataService.getBilling();
// The button, the saved bill, its customer, and then one line after the other
const Phases = [0.28, 2.6, 0.9, 0.7, 0.8];

function getTotal(lines: BillLine[]) {
  return lines.reduce(
    (sum, line) =>
      sum +
      products.find((product) => product.name === line.product)!.price *
        line.count,
    0,
  );
}

// BillTracker: a bill is written and saved, and the dashboard takes it in
function BillTrackerScene() {
  const scene = useRef<HTMLDivElement>(null);
  const { at, saved, isPressed, isSaved, written } = useEntries(
    scene,
    bills.length,
    Phases,
  );
  const bill = bills[at];
  const lines = bills.slice(0, saved).flatMap((item) => item.lines);
  const earned = useSmooth(start.earned + getTotal(lines));
  const count = useSmooth(start.bills + saved);
  const points = [...trend, 20 + earned / 32].map((value, index) => ({
    x: index * 30.7,
    y: 80 - value * 0.78,
  }));
  const last = points.at(-1)!;

  return (
    <div
      ref={scene}
      className="absolute inset-0 grid grid-cols-[254px_minmax(0,1fr)] bg-face text-[16px] leading-[1.3] tabular-nums"
    >
      <div className="flex flex-col border-r border-edge py-6 pr-6 pl-[26px]">
        <p className="flex items-baseline justify-between text-[15px] text-graphite">
          <b className="text-[24px] tracking-[-0.02em] text-ink">
            Bill {bill.number}
          </b>
          {isSaved ? "Saved" : "New"}
        </p>
        <p className="mt-3.5 grid gap-px border-b border-rule pb-4">
          <b>{bill.customer}</b>
          <span className="text-[15px] text-graphite">{bill.city}</span>
        </p>
        <ul className="pt-2">
          {bill.lines.map((line, index) => (
            <li
              key={`${at} ${line.product}`}
              className={`flex items-baseline justify-between py-[7px] transition-[opacity,translate] duration-240 ease-frame ${index < written ? "" : "translate-y-1.5 opacity-0"}`}
            >
              {line.count} × {line.product}
              <b>{FormatService.euro(getTotal([line]))}</b>
            </li>
          ))}
        </ul>
        <p className="mt-auto flex items-baseline justify-between border-t border-rule pt-3.5 pb-4 text-[18px]">
          Total
          <b>{FormatService.euro(getTotal(bill.lines.slice(0, written)))}</b>
        </p>
        <SceneButton text="Save" isPressed={isPressed} isDone={isSaved} />
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_104px] grid-rows-[auto_1fr_auto] text-[14.5px]">
        <p className="border-r border-b border-rule px-5 pt-[22px] pb-4 text-graphite">
          <b className="block text-[30px] leading-[1.15] tracking-[-0.03em] text-ink">
            {FormatService.euro(earned)}
          </b>
          Earned this month
        </p>
        <p className="border-b border-rule px-5 pt-[22px] pb-4 text-graphite">
          <b className="block text-[30px] leading-[1.15] tracking-[-0.03em] text-ink">
            {Math.round(count)}
          </b>
          Bills
        </p>

        <div className="col-span-2 px-5 pt-3.5">
          <b className="text-[15.5px]">Sales trend over time</b>
          <svg
            viewBox="0 0 346 84"
            className="mt-2.5 w-full overflow-visible fill-none"
          >
            <path d="M0 83.5H346" className="stroke-rule" />
            <path
              d={`M${points.map(({ x, y }) => `${x} ${y}`).join("L")}`}
              strokeWidth="2"
              strokeLinejoin="round"
              className="stroke-ink"
            />
            <rect
              x={last.x - 4}
              y={last.y - 4}
              width="8"
              height="8"
              className="fill-ink"
            />
          </svg>
        </div>

        <div className="col-span-2 px-5 pt-3.5 pb-[18px]">
          <b className="text-[15.5px]">Top selling products</b>
          <ul className="mt-2 grid gap-[5px]">
            {products.map((product) => (
              <SoldProduct
                key={product.name}
                name={product.name}
                count={
                  product.sold +
                  lines
                    .filter((line) => line.product === product.name)
                    .reduce((sum, line) => sum + line.count, 0)
                }
              />
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default BillTrackerScene;
