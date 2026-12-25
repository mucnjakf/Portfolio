// Lines that are drawn once more when something comes along them
function DrawnWays({ ways, isLit }: { ways: string[]; isLit: boolean }) {
  return (
    <g>
      {ways.map((way) => (
        <path
          key={way}
          d={way}
          pathLength={1}
          strokeWidth={1.25}
          className={`fill-none stroke-ink [stroke-dasharray:1] ${
            isLit
              ? "transition-[stroke-dashoffset] duration-620 ease-frame"
              : "opacity-0 transition-opacity duration-240 [stroke-dashoffset:1]"
          }`}
        />
      ))}
    </g>
  );
}

export default DrawnWays;
