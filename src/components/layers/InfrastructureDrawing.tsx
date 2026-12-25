import DrawnTable from "./DrawnTable.tsx";
import DrawnBox from "../drawing/DrawnBox.tsx";
import DrawnLine from "../drawing/DrawnLine.tsx";
import DrawnPart from "../drawing/DrawnPart.tsx";
import DrawnText from "../drawing/DrawnText.tsx";
import Drawing from "../drawing/Drawing.tsx";
import { DataService } from "../../services/dataService.tsx";
import type { OrderScene } from "../../types/orderScene.ts";

const { steps } = DataService.getOrderStory();
// The trace of one request, by OpenTelemetry
const Spans = [
  { name: "App", x: 90, width: 486 },
  { name: "API", x: 116, width: 446 },
  { name: "Request", x: 146, width: 392 },
  { name: "SQL", x: 330, width: 176 },
];
const Resources = ["PostgreSQL", "Redis", "Blob storage", "SignalR"];

function InfrastructureDrawing({ scene }: { scene: OrderScene }) {
  const { lit, settled } = scene;

  return (
    <Drawing width={600} height={375}>
      <DrawnTable
        x={24}
        y={24}
        name="Orders"
        columns={[56, 66, 78, 104]}
        rows={[
          [1, 0.62, 0.86, 0.5],
          [1, 0.84, 0.58, 0.74],
          [1, 0.55, 0.72, 0.9],
        ]}
        isWritten={lit.includes("row")}
      >
        {["#131", "T3", "€16.50", steps[settled]?.state].map((text, index) => (
          <DrawnText
            key={index}
            x={[36, 92, 158, 236][index]}
            y={139.5}
            size={13.5}
            tone="paper"
          >
            {text}
          </DrawnText>
        ))}
      </DrawnTable>

      <DrawnTable
        x={344}
        y={24}
        name="StockMovements"
        columns={[120, 112]}
        rows={[
          [1, 0.7],
          [1, 0.48],
          [1, 0.82],
        ]}
        isWritten={lit.includes("stock")}
      >
        <DrawnText x={356} y={139.5} size={13.5} tone="paper">
          Order #131
        </DrawnText>
        <rect x={476} y={131} width={62} height={7} className="fill-paper" />
      </DrawnTable>
      <DrawnLine d="M328 135H344" />

      {Spans.map((span, index) => (
        <g key={span.name}>
          <DrawnText x={24} y={180 + index * 25} size={13.5} tone="note">
            {span.name}
          </DrawnText>
          <DrawnLine
            d={`M90 ${175.5 + index * 25}H576`}
            className="opacity-60"
          />
          <rect
            x={span.x}
            y={170 + index * 25}
            width={span.width}
            height={11}
            className={`origin-left transition-transform duration-220 ease-frame [transform-box:fill-box] ${
              lit.includes(`span-${index}`) ? "fill-ink" : "scale-x-6 fill-edge"
            }`}
          />
        </g>
      ))}

      <DrawnLine d="M0 317H600" isStrong />
      {Resources.map((name, index) => {
        const x = 24 + index * 142;

        return (
          <DrawnPart key={name} isLit={lit.includes(`run-${index}`)}>
            <DrawnBox x={x} y={283} width={126} height={68} />
            <DrawnText x={x + 14} y={323}>
              {name}
            </DrawnText>
            <rect
              x={x + 107}
              y={294}
              width={8}
              height={8}
              className="fill-ink transition-[fill] duration-180 group-data-lit/part:fill-paper"
            />
          </DrawnPart>
        );
      })}
    </Drawing>
  );
}

export default InfrastructureDrawing;
