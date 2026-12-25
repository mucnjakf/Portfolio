import DrawnBox from "../drawing/DrawnBox.tsx";
import DrawnLine from "../drawing/DrawnLine.tsx";
import DrawnPart from "../drawing/DrawnPart.tsx";
import DrawnText from "../drawing/DrawnText.tsx";
import Drawing from "../drawing/Drawing.tsx";
import { DataService } from "../../services/dataService.tsx";
import type { OrderScene } from "../../types/orderScene.ts";

const { steps } = DataService.getOrderStory();
const Pipeline = ["Telemetry", "Orders", "Menu", "Tables", "Cache"];
const PipeWidth = 98;
const TaskWidth = 122;

// A request on its way through the MediatR pipeline to its handler
function BackendDrawing({ scene }: { scene: OrderScene }) {
  const { lit } = scene;
  const step = steps[scene.step];

  return (
    <Drawing width={600} height={375}>
      <DrawnLine d="M0 49H24M576 49H600" isStrong />
      <DrawnLine d="M300 74V96H73V126M527 176V206" />

      <DrawnPart isLit={lit.includes("call")}>
        <DrawnBox x={24} y={24} width={552} height={50} />
        <DrawnText x={42} y={55} size={17}>
          {step.verb}
        </DrawnText>
        <DrawnText x={102} y={55} size={17}>
          {step.path}
        </DrawnText>
        <DrawnText x={558} y={55} anchor="end">
          {step.code}
        </DrawnText>
      </DrawnPart>

      <DrawnLine d="M24 151H576" isStrong />
      {Pipeline.map((name, index) => {
        const x = 24 + index * (PipeWidth + 15.5);

        return (
          <DrawnPart key={name} isLit={lit.includes(`pipe-${index}`)}>
            <DrawnBox x={x} y={126} width={PipeWidth} height={50} />
            <DrawnText x={x + PipeWidth / 2} y={157} anchor="middle">
              {name}
            </DrawnText>
          </DrawnPart>
        );
      })}
      <DrawnText x={300} y={114} size={14} anchor="middle" tone="note">
        MediatR pipeline
      </DrawnText>

      <DrawnBox x={24} y={206} width={552} height={145} />
      <DrawnText x={40} y={236} size={16}>
        {step.handler}
      </DrawnText>
      <DrawnLine d="M24 300H576" isStrong />
      {step.tasks.map(([verb, what], index) => {
        const x = 40 + index * (TaskWidth + 10.7);

        return (
          <DrawnPart key={index} isLit={lit.includes(`do-${index}`)}>
            <DrawnBox x={x} y={256} width={TaskWidth} height={78} />
            <DrawnText x={x + 13} y={288} size={16}>
              {verb}
            </DrawnText>
            <DrawnText x={x + 13} y={312} size={13.5}>
              {what}
            </DrawnText>
          </DrawnPart>
        );
      })}
    </Drawing>
  );
}

export default BackendDrawing;
