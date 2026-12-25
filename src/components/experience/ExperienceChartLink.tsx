// A contract on the line. It leads to its words in the list.
function ExperienceChartLink({
  href,
  label,
  from,
  to,
  y,
  isOn,
  onPoint,
}: {
  href: string;
  label: string;
  from: number;
  to: number;
  y: number;
  isOn: boolean;
  onPoint: (isPointed: boolean) => void;
}) {
  const way = `M${from} ${y}H${to}`;

  return (
    <a
      href={href}
      aria-label={label}
      onPointerEnter={() => onPoint(true)}
      onPointerLeave={() => onPoint(false)}
      onFocus={(event) =>
        event.target.matches(":focus-visible") && onPoint(true)
      }
      onBlur={() => onPoint(false)}
      className="group outline-none"
    >
      <path d={way} strokeWidth="44" className="stroke-transparent" />
      <path
        d={way}
        className={`transition-[stroke,stroke-width] group-hover:stroke-ink group-hover:stroke-[3.5] group-focus-visible:stroke-ink group-focus-visible:stroke-[3.5] group-active:stroke-[6] ${
          isOn ? "stroke-ink stroke-[3.5]" : "stroke-edge stroke-[1.5]"
        }`}
      />
      <rect
        x={from - 4}
        y={y - 4}
        width="8"
        height="8"
        className={`stroke-[1.5] transition-[fill,stroke] group-hover:fill-ink group-hover:stroke-ink group-focus-visible:fill-ink group-focus-visible:stroke-ink ${
          isOn ? "fill-ink stroke-ink" : "fill-paper stroke-edge"
        }`}
      />
    </a>
  );
}

export default ExperienceChartLink;
