import type { ElementType } from "react";
import {
  MdCheckCircle,
  MdHourglassEmpty,
  MdLocalBar,
  MdThumbUp,
} from "react-icons/md";

const Statuses: { icon: ElementType; color: string }[] = [
  { icon: MdHourglassEmpty, color: "text-app-amber" },
  { icon: MdThumbUp, color: "text-app-blue" },
  { icon: MdLocalBar, color: "text-app-ink" },
  { icon: MdCheckCircle, color: "text-app-green" },
];

function AppStatusIcon({
  status,
  size,
  isReached = true,
  className = "",
}: {
  status: number;
  size: number;
  isReached?: boolean;
  className?: string;
}) {
  const { icon: Icon, color } = Statuses[status];

  return (
    <Icon
      size={size}
      aria-hidden="true"
      className={`flex-none ${isReached ? color : ""} ${className}`}
    />
  );
}

export default AppStatusIcon;
