import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import DrawnLabel from "../drawing/DrawnLabel.tsx";
import ExperienceChartLink from "./ExperienceChartLink.tsx";
import Logo from "../display/Logo.tsx";
import { useLoop } from "../../hooks/useLoop.ts";
import { useMediaQuery } from "../../hooks/useMediaQuery.ts";
import { useMotion } from "../../hooks/useMotion.ts";
import { useSize } from "../../hooks/useSize.ts";
import { WayService } from "../../services/wayService.ts";
import type { Contract } from "../../types/contract.ts";
import type { Point } from "../../types/point.ts";
import type { ReadingPlace } from "../../types/readingPlace.ts";

// Seconds of a ride, and of the rest after it
const Ride = 8;
const Rest = 3.5;

// One line through the years, a level up with every company. The logo goes back along it while the
// list is read from the newest contract down. On phones the list is below the chart, so there the
// logo rides by itself.
function ExperienceChart({
  contracts,
  shown,
  place,
  onPoint,
}: {
  contracts: Contract[];
  shown: number;
  place: RefObject<ReadingPlace>;
  onPoint: (index: number) => void;
}) {
  const chart = useRef<HTMLDivElement>(null);
  const rider = useRef<HTMLSpanElement>(null);
  const spot = useRef(-1);
  const { width, height } = useSize(chart);
  const { still } = useMotion();
  const isWide = useMediaQuery("(min-width: 60rem)");

  const old = [...contracts].reverse();
  const companies = [...new Set(old.map((contract) => contract.company))];
  const first = Math.floor(old[0].start / 12);
  const last = Math.floor(contracts[0].end / 12);
  const years = Array.from({ length: last - first + 1 }, (_, at) => first + at);

  const getX = (month: number) =>
    ((month - first * 12) / (12 * years.length)) * width;
  const [high, low] = isWide ? [118, height - 150] : [74, height - 112];
  const getY = (company: string) =>
    low -
    (companies.indexOf(company) * (low - high)) /
      Math.max(companies.length - 1, 1);

  // The line starts left of the chart, which cuts it off
  const way: Point[] = [[-60, getY(old[0].company)]];
  const spans = old
    .map(({ company, start, end }) => {
      way.push([getX(start), way.at(-1)![1]], [getX(start), getY(company)]);
      const from = WayService.getLength(way);
      way.push([getX(end), getY(company)]);

      return { from, to: WayService.getLength(way) };
    })
    .reverse();
  const endY = way.at(-1)![1];
  way.push([width, endY]);
  const length = WayService.getLength(way);

  const getAim = () => {
    const { index, share } = place.current;
    const from = spans[index]?.to ?? 0;

    return index < 0
      ? length - 22
      : from + ((spans[index + 1]?.to ?? spans[index].from) - from) * share;
  };

  const put = (distance: number) => {
    const [x, y] = WayService.getPlace(way, distance);

    spot.current = distance;
    rider.current!.style.translate = `calc(${x}px - 50%) calc(${y}px - 50%)`;
  };

  // Where nothing moves by itself it is simply where the reader is
  useEffect(() => {
    if (still || spot.current < 0) {
      put(isWide ? getAim() : length - 22);
    }
  });

  useLoop(chart, (seconds, delta) => {
    if (isWide) {
      const aim = getAim();

      put(spot.current + (aim - spot.current) * (1 - Math.exp(-delta * 9)));

      return;
    }

    const part = Math.min((seconds % (Ride + Rest)) / Ride, 1);

    put(60 + (length - 82) * part * part * (3 - 2 * part));
  });

  return (
    <div
      ref={chart}
      className="absolute inset-y-0 right-0 left-pad overflow-visible"
    >
      <svg
        role="group"
        aria-label={`Contracts from ${first} to ${last}`}
        className="absolute inset-0 size-full overflow-visible font-medium"
      >
        {years.map((year) => (
          <g key={year}>
            <path
              d={`M${getX(year * 12)} 0V${height}`}
              className="stroke-rule stroke-(length:--hair)"
            />
            <DrawnLabel
              x={getX(year * 12) + 7}
              y={height - 16}
              lines={[isWide ? `${year}` : `’${year % 100}`]}
              isNote
            />
          </g>
        ))}

        <path
          d={WayService.getPath(way)}
          strokeWidth="1.5"
          className="fill-none stroke-edge"
        />

        {contracts.map((contract, index) => (
          <ExperienceChartLink
            key={contract.name}
            href={`#contract-${index}`}
            label={`${contract.name}, ${contract.company}`}
            from={getX(contract.start)}
            to={getX(contract.end)}
            y={getY(contract.company)}
            isOn={index === shown}
            onPoint={(isPointed) => onPoint(isPointed ? index : -1)}
          />
        ))}

        {companies.map((company) => {
          const own = old.filter((contract) => contract.company === company);
          const from = Math.floor(own[0].start / 12);
          const to = Math.floor(own.at(-1)!.end / 12);
          const x = getX(own[0].start);
          // Clear of the logo. Words that would run over the edge go to the line's other side.
          const gap = isWide ? 24 : 20;
          const isLeft = x + gap + company.length * 8 + 8 > width;

          return (
            <DrawnLabel
              key={company}
              x={isLeft ? x - gap : x + gap}
              y={getY(company) + (isWide ? 37 : 32)}
              lines={[company, from === to ? `${from}` : `${from}–${to}`]}
              anchor={isLeft ? "end" : "start"}
            />
          );
        })}
        <DrawnLabel
          x={width - 14}
          y={endY - 30}
          lines={["Available for hire"]}
          anchor="end"
        />
      </svg>

      <span
        ref={rider}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0"
      >
        <Logo className="size-8 lg:size-9" />
      </span>
    </div>
  );
}

export default ExperienceChart;
