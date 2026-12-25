import type { ReactNode } from "react";

const Tones = {
  ink: "fill-ink group-data-lit/part:fill-paper",
  note: "fill-graphite font-normal group-data-lit/part:fill-paper",
  paper: "fill-paper",
};

function DrawnText({
  x,
  y,
  size = 15.5,
  anchor = "start",
  tone = "ink",
  className = "",
  children,
}: {
  x: number;
  y: number;
  size?: number;
  anchor?: "start" | "middle" | "end";
  tone?: keyof typeof Tones;
  className?: string;
  children: ReactNode;
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      textAnchor={anchor}
      className={`transition-[fill,opacity] duration-180 ${Tones[tone]} ${className}`}
    >
      {children}
    </text>
  );
}

export default DrawnText;
