import type { ReactNode } from "react";

// A layer of a drawing: what the sweeping line leaves behind it, or what it takes away. "lag" is
// how far it stays behind the line at first, as a part of the width.
function SweepLayer({
  side,
  lag = 0,
  children,
}: {
  side: "behind" | "ahead";
  lag?: number;
  children: ReactNode;
}) {
  return (
    <div
      style={{
        clipPath:
          side === "behind"
            ? `inset(0 calc(${100 * (1 + lag)}% - var(--sweep) * ${100 * (1 + lag)}%) 0 0)`
            : "inset(0 0 0 calc(var(--sweep) * 100%))",
      }}
      className="absolute inset-0"
    >
      {children}
    </div>
  );
}

export default SweepLayer;
