import { useEffect, useRef } from "react";
import SweepLayer from "./SweepLayer.tsx";
import Drawing from "../drawing/Drawing.tsx";
import DrawnBox from "../drawing/DrawnBox.tsx";
import DrawnPort from "../drawing/DrawnPort.tsx";
import DrawnText from "../drawing/DrawnText.tsx";
import { useLoop } from "../../hooks/useLoop.ts";
import { WayService } from "../../services/wayService.ts";
import type { ServiceDrawingProps } from "../../propTypes/serviceDrawingProps.ts";
import type { Point } from "../../types/point.ts";

// The way through the old system, and the straight one through the new
const Detour: Point[] = [
  [0, 200],
  [196, 200],
  [196, 110],
  [281, 110],
  [281, 228],
  [356, 228],
  [356, 93],
  [440, 93],
  [440, 249],
  [500, 249],
  [500, 200],
  [640, 200],
];
const Gap = 66;
const Speed = 78;
const Count = Math.ceil(WayService.getLength(Detour) / Gap) + 1;
const Old = [
  [170, 84, 72, 52],
  [170, 150, 52, 96],
  [170, 262, 86, 62],
  [232, 150, 60, 44],
  [256, 78, 50, 58],
  [234, 206, 82, 44],
  [268, 262, 52, 68],
  [320, 70, 78, 46],
  [306, 128, 62, 66],
  [328, 206, 56, 52],
  [332, 270, 70, 54],
  [410, 70, 60, 84],
  [382, 168, 88, 50],
  [396, 230, 74, 38],
  [414, 280, 56, 50],
];
const New = ["Web", "Rules", "Data"];

// Straight up to the line, and the old way from there on
function getWay(line: number) {
  const way: Point[] = [
    [0, 200],
    [line, 200],
  ];

  Detour.forEach((point, index) => {
    const last = Detour[index - 1];

    if (!last || point[0] <= line) {
      return;
    }

    if (last[0] <= line) {
      way.push([line, last[1]]);
    }

    way.push(point);
  });

  return way;
}

// Modernization: the old system is replaced from one side to the other, and the requests never stop
function ModernizationDrawing({
  stage,
  phase,
  progress,
  shown,
}: ServiceDrawingProps) {
  const way = useRef<SVGPathElement>(null);
  const requests = useRef<(SVGRectElement | null)[]>([]);

  const draw = (seconds: number) => {
    const line = phase === "after" ? 640 : (640 - shown) / 2;
    const points = getWay(
      phase === "on" ? line + progress.current * shown : line,
    );
    const length = WayService.getLength(points);

    way.current!.setAttribute("d", WayService.getPath(points));
    requests.current.forEach((request, index) => {
      const distance = ((seconds * Speed) % Gap) + index * Gap;
      const [x, y] = WayService.getPlace(points, distance);

      request!.setAttribute(
        "transform",
        distance > length ? "scale(0)" : `translate(${x} ${y})`,
      );
    });
  };

  useEffect(() => draw(0.4), [phase, shown]); // oxlint-disable-line react/exhaustive-deps

  useLoop(stage, draw);

  return (
    <>
      <SweepLayer side="ahead">
        <Drawing width={640} height={400} isCut>
          <path
            d="M206 84V56H434V70M213 324V346H367V324M294 330V360H442V330M242 97H256M320 183H306M398 143H410M256 300H268M402 304H414M306 97H320"
            strokeWidth={1.25}
            className="fill-none stroke-edge"
          />
          {Old.map(([x, y, boxWidth, boxHeight]) => (
            <rect
              key={`${x} ${y}`}
              x={x}
              y={y}
              width={boxWidth}
              height={boxHeight}
              strokeWidth={1.25}
              strokeDasharray="5 3 2 3"
              className="fill-face stroke-graphite"
            />
          ))}
          <DrawnText x={213} y={297.5} size={12} anchor="middle" tone="note">
            Don’t touch
          </DrawnText>
        </Drawing>
      </SweepLayer>

      <SweepLayer side="behind">
        <Drawing width={640} height={400} isCut>
          <rect
            x={170}
            y={70}
            width={300}
            height={260}
            strokeWidth={1.25}
            strokeDasharray="2 6"
            className="fill-none stroke-edge"
          />
          <DrawnText x={182} y={92} size={12.5} tone="note">
            Before
          </DrawnText>
          <DrawnText x={458} y={318} size={12.5} anchor="end" tone="note">
            Requests lost: 0
          </DrawnText>
        </Drawing>
      </SweepLayer>

      <div className="absolute inset-0">
        <Drawing width={640} height={400} isCut>
          <path ref={way} strokeWidth={2} className="fill-none stroke-ink" />
          {Array.from({ length: Count }, (_, index) => (
            <rect
              key={index}
              ref={(request) => {
                requests.current[index] = request;
              }}
              x={-4.5}
              y={-4.5}
              width={9}
              height={9}
              className="fill-ink"
            />
          ))}
        </Drawing>
      </div>

      <SweepLayer side="behind">
        <Drawing width={640} height={400} isCut>
          {New.map((name, index) => {
            const x = 182 + index * 98;

            return (
              <g key={name}>
                <DrawnBox
                  x={x}
                  y={166}
                  width={80}
                  height={68}
                  className="fill-face stroke-ink"
                />
                <DrawnPort x={x} y={200} size={7} />
                <DrawnPort x={x + 80} y={200} size={7} />
                <DrawnText x={x + 40} y={204.5} size={13} anchor="middle">
                  {name}
                </DrawnText>
              </g>
            );
          })}
        </Drawing>
      </SweepLayer>
    </>
  );
}

export default ModernizationDrawing;
