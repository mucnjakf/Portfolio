import type { ReactNode } from "react";

// Boxes and texts that turn over together while they are lit
function DrawnPart({
  isLit,
  children,
}: {
  isLit: boolean;
  children: ReactNode;
}) {
  return (
    <g data-lit={isLit || undefined} className="group/part">
      {children}
    </g>
  );
}

export default DrawnPart;
