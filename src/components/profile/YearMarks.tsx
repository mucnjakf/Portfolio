import type { MarksProps } from "../../propTypes/marksProps.ts";

// Every year stands a bit higher than the last, on a line that goes on
function YearMarks({ goal, count, turn }: MarksProps) {
  const years = Array.from({ length: goal }, (_, index) => index);

  return (
    <>
      <path d="M0 44H92" className="stroke-edge" />
      {years.map((year) => (
        <path
          key={year}
          d={`M${4 + (year * 85) / goal} 44V${32 - (year * 24) / Math.max(goal - 1, 1)}`}
          className={`origin-bottom transition-[opacity,scale] duration-240 ease-frame [transform-box:fill-box] ${year < count ? "" : "opacity-18"} ${year === turn ? "scale-y-130" : ""}`}
        />
      ))}
      <rect
        x={86}
        y={41}
        width={6}
        height={6}
        className={`origin-center fill-ink stroke-none transition-[opacity,scale] duration-240 ease-frame [transform-box:fill-box] ${count < goal ? "opacity-18" : ""} ${turn === goal ? "scale-170" : ""}`}
      />
    </>
  );
}

export default YearMarks;
