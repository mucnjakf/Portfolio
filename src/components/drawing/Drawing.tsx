import type { ReactNode } from "react";

// Everything drawn on the page is made of these: thin lines, square corners and the page's colours.
// What a drawing says is also said in words next to it, so it is hidden from screen readers. One
// that is cut fills its place, and loses its sides where that is narrower.
function Drawing({
  width,
  height,
  isCut = false,
  children,
}: {
  width: number;
  height: number;
  isCut?: boolean;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio={isCut ? "xMidYMid slice" : undefined}
      aria-hidden="true"
      className="block size-full font-medium tracking-[-0.01em] select-none"
    >
      {children}
    </svg>
  );
}

export default Drawing;
