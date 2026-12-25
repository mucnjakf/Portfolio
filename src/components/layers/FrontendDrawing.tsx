import DrawnBox from "../drawing/DrawnBox.tsx";
import DrawnButton from "../drawing/DrawnButton.tsx";
import DrawnFade from "../drawing/DrawnFade.tsx";
import DrawnLine from "../drawing/DrawnLine.tsx";
import DrawnPart from "../drawing/DrawnPart.tsx";
import DrawnPort from "../drawing/DrawnPort.tsx";
import DrawnText from "../drawing/DrawnText.tsx";
import DrawnWays from "../drawing/DrawnWays.tsx";
import Drawing from "../drawing/Drawing.tsx";
import { DataService } from "../../services/dataService.tsx";
import type { OrderScene } from "../../types/orderScene.ts";

const { steps } = DataService.getOrderStory();
const Cart = [
  { name: "Aperol Spritz", price: "8.00" },
  { name: "Mojito", price: "8.50" },
];
const Queue = [
  { number: "#128", table: "T5", total: "€3.20", state: "Active" },
  { number: "#129", table: "T8", total: "€9.40", state: "Accepted" },
];
const Actions = ["Accept", "Start", "Complete"];

// The guest's phone and the bar's tablet. What is pressed on one shows on both.
function FrontendDrawing({ scene }: { scene: OrderScene }) {
  const { lit, shown } = scene;
  const isSent = shown >= 0;
  const isServed = shown === steps.length - 1;
  const orders = [
    ...Queue,
    {
      number: "#131",
      table: "T3",
      total: "€16.50",
      state: steps[shown]?.state ?? "",
    },
  ];

  return (
    <Drawing width={600} height={375}>
      <DrawnLine d="M0 170H600" />

      <DrawnBox x={24} y={24} width={156} height={327} />
      <DrawnText x={40} y={54} size={16}>
        Table T3
      </DrawnText>
      <DrawnLine d="M24 70H180" />

      <DrawnFade isShown={!isSent}>
        {Cart.map((item, index) => (
          <g key={item.name}>
            <DrawnText x={40} y={98 + index * 27} size={13.5}>
              {item.name}
            </DrawnText>
            <DrawnText x={164} y={98 + index * 27} size={13.5} anchor="end">
              {item.price}
            </DrawnText>
          </g>
        ))}
        <DrawnLine d="M40 142H164" />
        <DrawnText x={40} y={169}>
          Total
        </DrawnText>
        <DrawnText x={164} y={169} anchor="end">
          €16.50
        </DrawnText>
        <DrawnButton
          x={40}
          y={296}
          width={124}
          height={39}
          text="Pay €16.50"
          isPressed={lit.includes("pay")}
        />
      </DrawnFade>

      <DrawnFade isShown={isSent}>
        <DrawnLine d="M46 96V246" />
        {steps.map((step, index) => (
          <g key={step.milestone}>
            <rect
              x={40}
              y={90 + index * 50}
              width={12}
              height={12}
              strokeWidth={1.25}
              className={`transition-[fill,stroke] duration-180 ${index <= shown ? "fill-ink stroke-ink" : "fill-face stroke-edge"}`}
            />
            <DrawnText
              x={64}
              y={101 + index * 50}
              size={13.5}
              tone={index === shown ? "ink" : "note"}
            >
              {step.milestone}
            </DrawnText>
          </g>
        ))}
        <DrawnText x={40} y={321} size={14} tone="note">
          Order #131
        </DrawnText>
      </DrawnFade>

      <DrawnBox x={220} y={24} width={356} height={327} />
      <DrawnText x={236} y={54} size={16}>
        Bar
      </DrawnText>
      <DrawnText x={560} y={54} size={14} anchor="end" tone="note">
        {isSent && !isServed ? 3 : 2} open
      </DrawnText>
      <DrawnLine d="M220 70H576M220 110H576M220 150H576" />

      <DrawnFade isShown={!isSent}>
        <DrawnText x={398} y={256} size={14} anchor="middle" tone="note">
          The next order shows up here
        </DrawnText>
      </DrawnFade>

      <DrawnFade isShown={isSent}>
        <DrawnText x={236} y={224} size={14.5}>
          1 Aperol Spritz
        </DrawnText>
        <DrawnText x={236} y={250} size={14.5}>
          1 Mojito
        </DrawnText>
        <DrawnFade isShown={!isServed}>
          <DrawnButton
            x={236}
            y={296}
            width={324}
            height={39}
            text={Actions[shown] ?? Actions[0]}
            isPressed={lit.includes("act")}
          />
        </DrawnFade>
        <DrawnFade isShown={isServed}>
          <DrawnText x={398} y={321} size={14} anchor="middle" tone="note">
            Served to Table T3
          </DrawnText>
        </DrawnFade>
      </DrawnFade>

      {orders.map((order, index) => {
        const y = 96 + index * 40;
        const isNew = index === Queue.length;

        return (
          <DrawnFade key={order.number} isShown={!isNew || isSent}>
            <DrawnPart isLit={isNew && lit.includes("new")}>
              {isNew && <DrawnBox x={220} y={150} width={356} height={40} />}
              <DrawnText x={236} y={y} size={15}>
                {order.number}
              </DrawnText>
              <DrawnText x={292} y={y} size={15}>
                {order.table}
              </DrawnText>
              <DrawnText x={338} y={y} size={15}>
                {order.total}
              </DrawnText>
              <DrawnText x={560} y={y} size={15} anchor="end">
                {order.state}
              </DrawnText>
            </DrawnPart>
          </DrawnFade>
        );
      })}

      <DrawnWays
        ways={["M0 170H24", "M200 170H180", "M200 170H220", "M600 170H576"]}
        isLit={lit.includes("news")}
      />
      {[24, 180, 220, 576].map((x) => (
        <DrawnPort key={x} x={x} y={170} />
      ))}
    </Drawing>
  );
}

export default FrontendDrawing;
