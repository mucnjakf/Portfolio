import { useRef, useState } from "react";
import Drawing from "../drawing/Drawing.tsx";
import DrawnLine from "../drawing/DrawnLine.tsx";
import DrawnPort from "../drawing/DrawnPort.tsx";
import DrawnText from "../drawing/DrawnText.tsx";
import { useLoop } from "../../hooks/useLoop.ts";
import { useMotion } from "../../hooks/useMotion.ts";
import type { ServiceDrawingProps } from "../../propTypes/serviceDrawingProps.ts";

// What each choice costs on the first day, and every year after it
const Choices = [
  { name: "Buy", start: 10, yearly: 19, width: 37 },
  { name: "Refactor", start: 36, yearly: 4, width: 70.6 },
  { name: "Rewrite", start: 72, yearly: 2, width: 64 },
];
const Years = [0, 1, 2, 3, 4, 5];
const Last = Years.length - 1;
const Left = 130;
const Year = 58.8;
const Floor = 318;
const Scale = 2.3;
// The height a label needs
const Room = 27;
// Stay on the last year, go back to the first day, and let the years pass again
const Phases = { stay: 3.4, back: 0.9, wait: 0.6, pass: 5 };
const Cycle = Phases.stay + Phases.back + Phases.wait + Phases.pass;

function getYear(time: number) {
  const back = (time - Phases.stay) / Phases.back;

  if (back < 0) {
    return Last;
  }

  if (back < 1) {
    return Last * (1 - back * back * (3 - 2 * back));
  }

  const pass = time - Phases.stay - Phases.back - Phases.wait;

  return (Math.max(pass, 0) / Phases.pass) * Last;
}

// Technical strategy: which choice costs the least depends on how many years it has to last
function StrategyDrawing({
  stage,
  phase,
  progress,
  shown,
}: ServiceDrawingProps) {
  const { reduced } = useMotion();
  const [passed, setPassed] = useState(-1);
  const time = useRef(0);

  useLoop(stage, (_, delta) => {
    if (phase === "after") {
      time.current = (time.current + delta) % Cycle;
      setPassed(getYear(time.current));

      return;
    }

    const line = (640 - shown) / 2 + progress.current * shown;

    setPassed(Math.min(Math.max((line - Left) / Year, 0), Last));
  });

  const year =
    reduced || (passed < 0 && phase === "after") ? Last : Math.max(passed, 0);
  const full = Math.floor(year + 0.001);
  const x = Left + year * Year;
  const costs = Choices.map((choice) => choice.start + choice.yearly * year);
  const best = costs.indexOf(Math.min(...costs));
  const ends = costs.map((cost) => Floor - cost * Scale);

  // Labels that would lie on each other make room, half each
  const getNudge = (index: number) => {
    const near = ends.findIndex(
      (end, other) => other !== index && Math.abs(end - ends[index]) < Room,
    );

    if (near < 0) {
      return 0;
    }

    const gap = ends[index] - ends[near];
    const isBelow = gap > 0 || (gap === 0 && index === best);

    return ((Room - Math.abs(gap)) / 2) * (isBelow ? 1 : -1);
  };

  return (
    <Drawing width={640} height={400} isCut>
      <DrawnLine
        d={Years.map((each) => `M${Left + each * Year} 64V${Floor}`).join("")}
        className="stroke-rule"
      />
      <DrawnLine d={`M0 ${Floor}H640`} />
      {Years.map((each) => (
        <g key={each}>
          <DrawnPort
            x={Left + each * Year}
            y={Floor}
            size={6}
            className={`transition-[fill] ${each <= year ? "fill-ink" : "fill-edge"}`}
          />
          <DrawnText
            x={Left + each * Year}
            y={342}
            size={12.5}
            anchor="middle"
            tone="note"
          >
            {each}
          </DrawnText>
        </g>
      ))}
      <DrawnText x={438} y={342} size={12.5} tone="note">
        years
      </DrawnText>

      <path d="M126 40h190v56h-190z" className="fill-raise" />
      <DrawnText x={130} y={58} size={12.5} tone="note">
        {full === 0
          ? "Cheapest on day one"
          : `Cheapest after ${full} year${full === 1 ? "" : "s"}`}
      </DrawnText>
      <DrawnText x={130} y={84} size={22} className="tracking-[-0.03em]">
        {Choices[best].name}
      </DrawnText>

      {phase === "after" && year > 0 && year < Last && (
        <DrawnLine d={`M${x} 100V${Floor}`} isStrong />
      )}

      {Choices.map((choice, index) => (
        <path
          key={choice.name}
          d={`M${Left} ${Floor - choice.start * Scale}L${x} ${ends[index]}`}
          strokeWidth={index === best ? 2.5 : 1.5}
          className={`fill-none ${index === best ? "stroke-ink" : "stroke-graphite"}`}
        />
      ))}
      {Choices.map((choice, index) => (
        <g key={choice.name} transform={`translate(${x} ${ends[index]})`}>
          <DrawnPort
            x={0}
            y={0}
            className={index === best ? "fill-ink" : "fill-graphite"}
          />
          <g transform={`translate(0 ${getNudge(index)})`}>
            <rect
              x={13}
              y={-12}
              width={choice.width}
              height={24}
              strokeWidth={1.25}
              className={
                index === best ? "fill-ink stroke-ink" : "fill-face stroke-edge"
              }
            />
            <DrawnText
              x={21}
              y={4.3}
              size={12.5}
              tone={index === best ? "paper" : "ink"}
            >
              {choice.name}
            </DrawnText>
          </g>
        </g>
      ))}
    </Drawing>
  );
}

export default StrategyDrawing;
