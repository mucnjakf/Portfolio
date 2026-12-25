import SweepLayer from "./SweepLayer.tsx";
import Drawing from "../drawing/Drawing.tsx";
import DrawnBox from "../drawing/DrawnBox.tsx";
import DrawnButton from "../drawing/DrawnButton.tsx";
import DrawnLine from "../drawing/DrawnLine.tsx";
import DrawnPort from "../drawing/DrawnPort.tsx";
import DrawnText from "../drawing/DrawnText.tsx";
import DrawnTrip from "../drawing/DrawnTrip.tsx";
import { useStory } from "../../hooks/useStory.ts";
import { WayService } from "../../services/wayService.ts";
import type { ServiceDrawingProps } from "../../propTypes/serviceDrawingProps.ts";
import type { Point } from "../../types/point.ts";

const Way: Point[] = [
  [306, 292],
  [306, 216],
  [372, 216],
  [372, 168],
  [420, 168],
  [420, 112],
  [452, 112],
];
const PhoneWay: Point[] = [
  [449, 266],
  [449, 252],
  [494, 252],
  [494, 220],
  [508, 220],
];
// The two maps turn at other places, so the trip has a stop at each of their corners
const Stops = [
  ...new Set([...WayService.getTurns(Way), ...WayService.getTurns(PhoneWay)]),
].sort((one, other) => one - other);
const Trip = 5.2;
// Wait, press "Follow it", go from stop to stop, and arrive
const Moments = [
  1.1,
  0.28,
  ...Stops.map((stop, index) => (stop - (Stops[index - 1] ?? 0)) * Trip),
  2.6,
  0.4,
];
const Steps = ["Packed", "On its way", "Delivered"];

// Product design & development: a blank page, its sketch, and the product. Then a parcel arrives
// on both of its screens at the same time.
function ProductDrawing({ stage, phase }: ServiceDrawingProps) {
  const moment = useStory(stage, Moments, {
    first: 0.5,
    rest: 6,
    isReady: phase === "after",
  });
  const stop = moment - 2;
  const isArrived = stop === Stops.length;
  const isGone = stop > Stops.length;
  const done = isArrived ? 3 : stop >= 0 && !isGone ? 2 : 1;
  const trip = {
    part: stop < 0 ? 0 : (Stops[stop] ?? 1),
    seconds: stop >= 0 && stop < Stops.length ? Moments[moment] : 0,
    isShown: !isGone,
  };

  return (
    <>
      <div className="absolute inset-0">
        <Drawing width={640} height={400} isCut>
          <DrawnBox x={108} y={48} width={376} height={270} />
        </Drawing>
      </div>

      <SweepLayer side="behind">
        <Drawing width={640} height={400} isCut>
          <g
            strokeWidth={1.25}
            strokeDasharray="4 3"
            className="fill-none stroke-graphite"
          >
            <path
              d="M108 48H484V318H108ZM428 132H528V352H428Z"
              className="fill-paper"
            />
            <path d="M108 72H484M284 72V318M284 72L484 318M484 72L284 318" />
            <path d="M124 89H232V107H124zM124 118H206M138 150H202M138 176H214M138 202H196" />
            <path d="M124 146h8v8h-8zM124 172h8v8h-8zM124 198h8v8h-8zM124 232H228V264H124z" />
            <path d="M438 152H488M438 172H510M438 190H518V276H438zM438 190L518 276M518 190L438 276" />
            <path d="M438 288H518V314H438z" />
          </g>
        </Drawing>
      </SweepLayer>

      <SweepLayer side="behind" lag={0.19}>
        <Drawing width={640} height={400} isCut>
          <DrawnBox
            x={108}
            y={48}
            width={376}
            height={270}
            className="fill-face stroke-ink"
          />
          <DrawnLine d="M108 72H484" />
          <path
            d="M119 57h6v6h-6zM130 57h6v6h-6zM141 57h6v6h-6z"
            className="fill-edge"
          />
          <path d="M226 55h140v10h-140z" className="fill-rule" />
          <DrawnText x={124} y={105} size={19} className="tracking-[-0.02em]">
            Your parcel
          </DrawnText>
          <DrawnText x={124} y={123} size={12.5} tone="note">
            {isArrived ? "Arrived" : "Arrives"} at 14:30
          </DrawnText>
          <DrawnLine d="M128 150V202" />
          {Steps.map((step, index) => (
            <g key={step}>
              <DrawnPort
                x={128}
                y={150 + index * 26}
                size={7}
                className={`stroke-[1.25] transition-[fill,stroke] duration-180 ${index < done ? "fill-ink stroke-ink" : "fill-face stroke-edge"}`}
              />
              <DrawnText
                x={142}
                y={154.5 + index * 26}
                size={12.5}
                tone={index < done ? "ink" : "note"}
              >
                {step}
              </DrawnText>
            </g>
          ))}
          <DrawnButton
            x={124}
            y={232}
            width={104}
            height={32}
            text="Follow it"
            size={12.5}
            isPressed={false}
          />
          <path d="M284.6 72.6h198.8v244.8h-198.8z" className="fill-paper" />
          <DrawnLine
            d="M324 72V318M372 72V318M420 72V318M460 72V318M284 112H484M284 168H484M284 216H484M284 270H484"
            className="stroke-rule"
          />
          <DrawnTrip way={Way} size={10} {...trip} />

          <DrawnBox
            x={428}
            y={132}
            width={100}
            height={220}
            className="fill-face stroke-ink"
          />
          <path
            d="M466 140h24v3h-24zM462 340h32v3h-32z"
            className="fill-edge"
          />
          <DrawnText x={438} y={163} size={12} tone="note">
            {isArrived ? "Arrived" : "Arrives"}
          </DrawnText>
          <DrawnText x={438} y={183} size={19} className="tracking-[-0.02em]">
            14:30
          </DrawnText>
          <path d="M438 194h80v84h-80z" className="fill-paper" />
          <DrawnLine
            d="M462 194V278M494 194V278M438 220H518M438 252H518"
            className="stroke-rule"
          />
          <DrawnTrip way={PhoneWay} size={8} {...trip} />
          <DrawnButton
            x={438}
            y={288}
            width={80}
            height={26}
            text="Follow it"
            size={11.5}
            isPressed={moment === 1}
          />
        </Drawing>
      </SweepLayer>
    </>
  );
}

export default ProductDrawing;
