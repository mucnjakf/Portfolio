import type { ReactNode } from "react";

// Something that is only there at times
function DrawnFade({
  isShown,
  children,
}: {
  isShown: boolean;
  children: ReactNode;
}) {
  return (
    <g
      className={`transition-opacity duration-180 ${isShown ? "" : "opacity-0"}`}
    >
      {children}
    </g>
  );
}

export default DrawnFade;
