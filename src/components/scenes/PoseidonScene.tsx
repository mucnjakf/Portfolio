import { useEffect, useRef } from "react";
import { useLoop } from "../../hooks/useLoop.ts";
import { useStory } from "../../hooks/useStory.ts";
import { DataService } from "../../services/dataService.tsx";

const Vessels = DataService.getVessels();
// The order they are checked in, over and over
const Order = [1, 0, 3, 2, 4];
// Aim at a vessel, judge it, and move on
const Phases = [1.5, 1.7, 0.5];

// Poseidon: vessels under way, and each event is checked by its speed and how long it took
function PoseidonScene() {
  const scene = useRef<HTMLDivElement>(null);
  const ways = useRef<(SVGPathElement | null)[]>([]);
  const ships = useRef<(SVGGElement | null)[]>([]);
  const aim = useRef<SVGGElement>(null);
  const gone = useRef(Vessels.map((vessel) => vessel.start));
  const moment = useStory(
    scene,
    Order.flatMap(() => Phases),
    { first: 0.4, rest: 1 },
  );
  const round = Math.floor(moment / Phases.length);
  const phase = moment < 0 ? 0 : moment % Phases.length;
  const at = Order[Math.max(round, 0)];
  const isJudged = phase > 0;
  // The events so far, the last one first. The sixth is only there to leave.
  const count = Math.max(round, 0) + (isJudged ? 1 : 0);
  const events = Array.from({ length: Order.length + 1 }, (_, place) => ({
    id: count - place,
    vessel:
      Vessels[Order[(count - place + 2 * Order.length - 1) % Order.length]],
  }));

  const draw = () => {
    Vessels.forEach((_, index) => {
      const way = ways.current[index]!;
      const length = way.getTotalLength();
      const spot = way.getPointAtLength(gone.current[index] * length);
      const next = way.getPointAtLength(gone.current[index] * length + 3);
      const turn = Math.atan2(next.x - spot.x, spot.y - next.y);

      ships.current[index]!.setAttribute(
        "transform",
        `translate(${spot.x} ${spot.y}) rotate(${(turn * 180) / Math.PI})`,
      );
      if (index === at) {
        aim.current!.setAttribute(
          "transform",
          `translate(${spot.x} ${spot.y})`,
        );
      }
    });
  };

  useEffect(draw);

  useLoop(scene, (_, delta) => {
    Vessels.forEach((vessel, index) => {
      const length = ways.current[index]!.getTotalLength();

      gone.current[index] =
        (gone.current[index] + (vessel.pace * delta) / length) % 1;
    });
    draw();
  });

  return (
    <div
      ref={scene}
      className="absolute inset-0 grid grid-cols-[448px_minmax(0,1fr)] bg-face text-[15.5px] leading-[1.3]"
    >
      <svg
        viewBox="0 0 448 400"
        className="h-[400px] w-[448px] bg-paper fill-none"
      >
        <path
          d="M112 0V400M224 0V400M336 0V400M0 100H448M0 200H448M0 300H448M36 0L72 84L128 168L206 262L292 336L392 400M-4 60L48 158L128 254L214 340L282 400"
          strokeWidth="1.4"
          className="stroke-rule"
        />
        <path
          d="M150 -4L172 38L198 52L206 84L240 108L252 140L290 158L306 196L344 214L360 250L402 268L418 302L452 318V-4ZM96 62L118 76L138 106L156 122L150 132L126 114L104 84ZM170 142L200 162L226 192L254 206L250 218L216 204L186 172L168 152ZM270 238L304 254L334 280L374 292L372 304L326 294L294 268L268 250ZM128 194L146 204L160 222L148 224L130 208Z"
          strokeWidth="1.6"
          className="fill-device stroke-edge"
        />
        {Vessels.map((vessel, index) => (
          <path
            key={vessel.number}
            ref={(way) => {
              ways.current[index] = way;
            }}
            d={vessel.way}
            strokeWidth="1.4"
            strokeDasharray="2 5"
            className="stroke-graphite"
          />
        ))}
        {Vessels.map((vessel, index) => (
          <g
            key={vessel.number}
            ref={(ship) => {
              ships.current[index] = ship;
            }}
          >
            <path
              d="M0 -10L6.5 8H-6.5Z"
              strokeWidth="1.8"
              strokeLinejoin="round"
              className={`stroke-ink ${!vessel.isLegal && (isJudged || index !== at) ? "fill-ink" : "fill-paper"}`}
            />
          </g>
        ))}
        <g
          ref={aim}
          className={`fill-ink transition-opacity duration-140 ${phase === 2 ? "opacity-0" : ""}`}
        >
          <path
            d="M-18 -9V-18H-9M9 -18H18V-9M18 9V18H9M-9 18H-18V9"
            strokeWidth="2.2"
            className="fill-none stroke-ink"
          />
          <g
            strokeWidth="6"
            strokeLinejoin="round"
            className="stroke-paper [paint-order:stroke]"
          >
            <text x="26" y="-3" className="text-[16.5px] font-medium">
              {Vessels[at].speed}
            </text>
            <text x="26" y="15" className="fill-soft text-[15px]">
              for {Vessels[at].time}
            </text>
          </g>
        </g>
      </svg>

      <div className="overflow-hidden border-l border-edge">
        <p className="relative z-1 flex h-[50px] items-center justify-between border-b border-edge bg-face px-[18px] text-[18px] font-medium">
          Events
          <span className="size-[9px] animate-blink bg-ink" />
        </p>
        <ul>
          {events.map(({ id, vessel }, place) => (
            <li
              key={id}
              className={`grid h-[70px] grid-cols-[1fr_auto] content-center border-b border-rule px-[18px] font-medium transition-[margin,opacity] duration-320 ease-frame ${place === 0 && phase === 1 ? "starting:-mt-[70px] starting:opacity-0" : ""} ${vessel.isLegal ? "" : "bg-ink text-paper"}`}
            >
              Vessel {vessel.number}
              <span>{vessel.isLegal ? "Legal" : "Illegal"}</span>
              <span
                className={`col-span-2 text-[14.5px] font-normal ${vessel.isLegal ? "text-graphite" : "opacity-72"}`}
              >
                {vessel.speed}, {vessel.time}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default PoseidonScene;
