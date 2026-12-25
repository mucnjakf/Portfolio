import type { ReactNode } from "react";
import { Gap } from "../../hooks/useLayerLayout.ts";

function LayerPlate({
  index,
  spread,
  isLit,
  isHovered,
  isGone,
  isUsed,
  children,
}: {
  index: number;
  spread: number;
  isLit: boolean;
  isHovered: boolean;
  isGone: boolean;
  isUsed: boolean;
  children: ReactNode;
}) {
  const edge = isLit ? "bg-ink outline-ink" : "bg-raise outline-edge";

  return (
    <div
      data-layer={index}
      style={{ transform: `translateZ(${(1.5 - index) * Gap * spread}px)` }}
      className={`absolute top-[-187.5px] left-[-300px] h-[375px] w-[600px] cursor-pointer outline outline-[1.25px] transition-[transform,opacity,background-color,outline-color] transform-3d ${
        isUsed
          ? "duration-[620ms,240ms,140ms,140ms]"
          : "duration-[1100ms,240ms,140ms,140ms]"
      } ease-[var(--ease-frame),linear,linear,linear] ${isHovered ? "bg-press" : "bg-face"} ${
        isLit ? "outline-ink" : "outline-edge"
      } ${isGone ? "pointer-events-none opacity-0" : ""}`}
    >
      {children}

      {/* The two edges of the plate that can be seen */}
      <div
        className={`absolute top-0 right-full h-full w-[9px] origin-right rotate-y-[-90deg] outline outline-[1.25px] transition-colors ${edge}`}
      />
      <div
        className={`absolute top-full left-0 h-[9px] w-full origin-top rotate-x-[-90deg] outline outline-[1.25px] transition-colors ${edge}`}
      />
    </div>
  );
}

export default LayerPlate;
