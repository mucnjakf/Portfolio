import type { MarksProps } from "../../propTypes/marksProps.ts";

// The companies around one person
function PartnerMarks({ goal, count, turn }: MarksProps) {
  const partners = Array.from({ length: goal }, (_, index) => {
    const angle = (index / goal - 0.25) * 2 * Math.PI;

    return { x: 66 + Math.cos(angle) * 23, y: 28 + Math.sin(angle) * 23 };
  });

  return (
    <>
      {partners.map(({ x, y }, index) => (
        <g
          key={index}
          className={`transition-opacity duration-120 ${index < count ? "" : "opacity-18"}`}
        >
          <path d={`M66 28L${x} ${y}`} />
          <rect
            x={x - 4}
            y={y - 4}
            width={8}
            height={8}
            className={`origin-center fill-ink stroke-none transition-[scale] duration-240 ease-frame [transform-box:fill-box] ${index === turn ? "scale-150" : ""}`}
          />
        </g>
      ))}
      <rect
        x={60}
        y={22}
        width={12}
        height={12}
        className="fill-ink stroke-none"
      />
    </>
  );
}

export default PartnerMarks;
