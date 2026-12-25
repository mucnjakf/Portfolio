import type { ElementType } from "react";

// How an icon moves when its link or button, a "group", is pointed at
const Moves = {
  none: "",
  right: "group-hover:translate-x-[5px]",
  out: "group-hover:translate-x-1 group-hover:-translate-y-1",
  up: "group-hover:-translate-y-1",
};

function LineIcon({
  icon: Icon,
  size = 18,
  move = "none",
  className = "",
}: {
  icon: ElementType;
  size?: number;
  move?: keyof typeof Moves;
  className?: string;
}) {
  return (
    <Icon
      size={size}
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={`flex-none transition-[translate] duration-240 ease-frame ${Moves[move]} ${className}`}
    />
  );
}

export default LineIcon;
