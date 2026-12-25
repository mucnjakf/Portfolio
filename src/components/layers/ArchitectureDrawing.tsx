import DrawnBox from "../drawing/DrawnBox.tsx";
import DrawnLine from "../drawing/DrawnLine.tsx";
import DrawnPort from "../drawing/DrawnPort.tsx";
import DrawnText from "../drawing/DrawnText.tsx";
import DrawnWays from "../drawing/DrawnWays.tsx";
import Drawing from "../drawing/Drawing.tsx";
import { DataService } from "../../services/dataService.tsx";
import type { OrderScene } from "../../types/orderScene.ts";

const Rings = [
  { name: "Api", x: 24, y: 24, width: 552, height: 327 },
  { name: "Infrastructure", x: 66, y: 68, width: 468, height: 262 },
  { name: "Application", x: 108, y: 112, width: 384, height: 197 },
];
const Ways = ["M0 222H150", "M600 222H450", "M300 0V156", "M300 375V288"];
const States = DataService.getOrderStory().steps.map((step) => step.state);

// Clean Architecture: the order in the middle depends on nothing around it
function ArchitectureDrawing({ scene }: { scene: OrderScene }) {
  const { lit, settled } = scene;

  return (
    <Drawing width={600} height={375}>
      {Rings.map((ring, index) => (
        <g key={ring.name}>
          <DrawnBox
            x={ring.x}
            y={ring.y}
            width={ring.width}
            height={ring.height}
            className={`fill-face ${lit.includes(`ring-${index}`) ? "stroke-ink" : "stroke-edge"}`}
          />
          <DrawnText x={ring.x + 18} y={ring.y + 29} size={16}>
            {ring.name}
          </DrawnText>
        </g>
      ))}

      <DrawnLine d={Ways.join("")} />
      <DrawnWays ways={Ways} isLit={lit.includes("ways")} />
      {Rings.map((ring) => (
        <g key={ring.name}>
          <DrawnPort x={ring.x} y={222} />
          <DrawnPort x={ring.x + ring.width} y={222} />
          <DrawnPort x={300} y={ring.y} />
          <DrawnPort x={300} y={ring.y + ring.height} />
        </g>
      ))}

      <rect x={150} y={156} width={300} height={132} className="fill-ink" />
      <DrawnText x={168} y={185} size={16} tone="paper">
        Domain
      </DrawnText>
      <DrawnText
        x={432}
        y={185}
        size={14}
        anchor="end"
        tone="paper"
        className="opacity-72"
      >
        An order
      </DrawnText>

      <path d="M196 226H404" strokeWidth={1.75} className="stroke-paper" />
      {States.map((state, index) => {
        const x = 196 + (index * 208) / 3;
        const isHere = index === settled;

        return (
          <g key={state}>
            <rect
              x={x - 7}
              y={219}
              width={14}
              height={14}
              strokeWidth={1.75}
              className={`stroke-paper transition-[fill] duration-180 ${isHere ? "fill-paper" : "fill-ink"}`}
            />
            <DrawnText
              x={x}
              y={262}
              size={13.5}
              anchor="middle"
              tone="paper"
              className={isHere ? "" : "font-normal opacity-72"}
            >
              {state}
            </DrawnText>
          </g>
        );
      })}
    </Drawing>
  );
}

export default ArchitectureDrawing;
