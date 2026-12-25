import { useState } from "react";
import ServicePiece from "./ServicePiece.tsx";
import Drawing from "../drawing/Drawing.tsx";
import DrawnBox from "../drawing/DrawnBox.tsx";
import DrawnLine from "../drawing/DrawnLine.tsx";
import DrawnPart from "../drawing/DrawnPart.tsx";
import DrawnPort from "../drawing/DrawnPort.tsx";
import DrawnText from "../drawing/DrawnText.tsx";
import { useStory } from "../../hooks/useStory.ts";
import type { ServiceDrawingProps } from "../../propTypes/serviceDrawingProps.ts";

// The systems around it. What comes in goes from their side to the frame, the rest the other way.
const Links = [
  { name: "Email", outside: 0, inside: 120, y: 135, isIn: false },
  { name: "Bank", outside: 0, inside: 120, y: 263, isIn: true },
  { name: "Web shop", outside: 640, inside: 520, y: 135, isIn: true },
  { name: "Accounting", outside: 640, inside: 520, y: 263, isIn: false },
];
// An order comes in from the web shop and is confirmed by email. Then the bank reports the
// payment, and it goes into the books.
const Beats = [
  { seconds: 0.9 },
  { seconds: 0.7, link: 2 },
  { seconds: 1.3, lit: "order" },
  { seconds: 0.7, link: 0 },
  { seconds: 0.5 },
  { seconds: 0.7, link: 1 },
  { seconds: 1.3, lit: "payment" },
  { seconds: 0.7, link: 3 },
];
const Bars = [38, 52, 31, 60, 47, 66, 56];
const Today = 5;
const Rows = [
  [74, 46],
  [58, 60],
  [88, 38],
  [66, 52],
];

// Custom software: spreadsheets become one system, and then the work goes through it
function SoftwareDrawing({ stage, phase, shown }: ServiceDrawingProps) {
  const moment = useStory(
    stage,
    Beats.map((beat) => beat.seconds),
    { rest: 0, isReady: phase === "after" },
  );
  const [last, setLast] = useState(moment);
  const [rounds, setRounds] = useState(0);

  // The numbers go on where the last round left them
  if (moment !== last) {
    setLast(moment);
    setRounds(moment < last ? rounds + 1 : rounds);
  }

  const { link, lit } = Beats[moment] ?? {};
  const orders = rounds + (moment > 1 ? 1 : 0);
  const isUnpaid = moment > 1 && moment < 6;
  const isWhole = phase !== "before";

  const figures = [
    { x: 220, name: "Orders", value: 128 + orders, isLit: lit === "order" },
    {
      x: 322,
      name: "In stock",
      value: (2940 - 2 * orders).toLocaleString("en"),
      isLit: lit === "order",
    },
    {
      x: 424,
      name: "Unpaid",
      value: isUnpaid ? 4 : 3,
      isLit: lit === "payment",
    },
  ];

  return (
    <Drawing width={640} height={400} isCut>
      <DrawnBox
        x={120}
        y={50}
        width={400}
        height={300}
        className={`fill-face stroke-ink transition-opacity delay-300 duration-1500 ${isWhole ? "" : "opacity-0"}`}
      />

      <g
        className={`transition-opacity duration-540 ${phase === "after" ? "" : "opacity-0"}`}
      >
        {Links.map(({ name, outside, inside, y, isIn }, index) => {
          const isOn = index === link;
          const [from, to] = isIn ? [outside, inside] : [inside, outside];
          const middle = outside ? 582 : 58;

          return (
            <g key={name}>
              <DrawnLine d={`M${outside} ${y}H${inside}`} isStrong />
              <rect
                x={-4.5}
                y={-4.5}
                width={9}
                height={9}
                style={{
                  translate: `${isOn ? to : from}px ${y}px`,
                  transitionDuration: isOn ? "0.7s" : "0s",
                }}
                className={`fill-ink transition-[translate] ${isOn ? "" : "opacity-0"}`}
              />
              <DrawnPort x={inside} y={y} />
              {/* The names only where there is room for them */}
              {shown > 630 && (
                <>
                  <DrawnBox x={middle - 46} y={y - 17} width={92} height={34} />
                  <DrawnText x={middle} y={y + 4.5} size={12} anchor="middle">
                    {name}
                  </DrawnText>
                </>
              )}
            </g>
          );
        })}
      </g>

      <ServicePiece from={[16, 36]} to={[120, 50, 78, 300]} phase={phase}>
        <path d="M134 62h10v10h-10zM128 92h62v20h-62z" className="fill-ink" />
        <path d="M136 100h34v4h-34z" className="fill-paper" />
        <path
          d="M136 126h30v4h-30zM136 148h40v4h-40zM136 170h26v4h-26zM136 192h36v4h-36z"
          className="fill-edge"
        />
      </ServicePiece>
      <ServicePiece from={[148, 18]} to={[198, 50, 322, 34]} phase={phase}>
        <path d="M210 62h96v10h-96z" className="fill-rule" />
        <path d="M496 61h12v12h-12z" className="fill-edge" />
      </ServicePiece>

      {figures.map(({ x, name, value, isLit }, index) => (
        <ServicePiece
          key={name}
          from={
            [
              [74, 128],
              [290, 52],
              [418, 22],
            ][index] as [number, number]
          }
          to={[x - 10, 96, index === 2 ? 94 : 93, 58]}
          phase={phase}
        >
          <DrawnPart isLit={isLit}>
            <DrawnBox
              x={x - 10}
              y={96}
              width={index === 2 ? 94 : 93}
              height={58}
            />
            <DrawnText x={x} y={115} size={11.5} tone="note">
              {name}
            </DrawnText>
            <DrawnText x={x} y={141} size={21} className="tracking-[-0.03em]">
              {value}
            </DrawnText>
          </DrawnPart>
        </ServicePiece>
      ))}

      <ServicePiece from={[212, 124]} to={[210, 164, 195, 106]} phase={phase}>
        <DrawnText x={220} y={182} size={11.5} tone="note">
          This week
        </DrawnText>
        {Bars.map((height, day) => (
          <rect
            key={day}
            x={221 + day * 25.5}
            y={196}
            width={18}
            height={66}
            style={{
              scale: `1 ${(height + (day === Today ? Math.min(orders, 4) * 1.5 : 0)) / 66}`,
            }}
            className={`origin-bottom transition-[scale] duration-500 ease-frame [transform-box:fill-box] ${day === Today ? "fill-ink" : "fill-edge"}`}
          />
        ))}
      </ServicePiece>
      <ServicePiece from={[350, 150]} to={[414, 164, 94, 106]} phase={phase}>
        <DrawnText x={424} y={182} size={11.5} tone="note">
          Next up
        </DrawnText>
        {[56, 44, 60, 38].map((width, index) => (
          <g key={index}>
            <DrawnPort
              x={427.5}
              y={198.5 + index * 18}
              size={7}
              className={index === orders % 4 ? "fill-ink" : "fill-edge"}
            />
            <rect
              x={438}
              y={196.5 + index * 18}
              width={width}
              height={4}
              className="fill-rule"
            />
          </g>
        ))}
      </ServicePiece>

      {Rows.map(([first, second], index) => {
        const y = 280 + index * 16;

        return (
          <ServicePiece
            key={index}
            from={
              [
                [34, 262],
                [178, 226],
                [312, 296],
                [500, 222],
              ][index] as [number, number]
            }
            to={[210, y, 298, 14]}
            phase={phase}
          >
            <rect
              x={217}
              y={y + 5}
              width={first}
              height={4}
              className="fill-edge"
            />
            <path
              d={`M330 ${y + 5}h${second}v4h-${second}zM420 ${y + 5}h34v4h-34z`}
              className="fill-rule"
            />
            <DrawnPort
              x={497.5}
              y={y + 7}
              size={7}
              className={`transition-[fill] duration-180 ${
                index === (rounds + 1) % 4 && !isUnpaid
                  ? "fill-ink"
                  : "fill-edge"
              }`}
            />
          </ServicePiece>
        );
      })}
    </Drawing>
  );
}

export default SoftwareDrawing;
