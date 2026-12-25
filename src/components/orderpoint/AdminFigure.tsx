import type { ElementType } from "react";
import { MdTrendingDown, MdTrendingUp } from "react-icons/md";
import AppCard from "./AppCard.tsx";
import { useSmooth } from "../../hooks/useSmooth.ts";

// A figure of the dashboard, which counts to its next value
function AdminFigure({
  name,
  value,
  format,
  change,
  isGood = change > 0,
  icon: Icon,
  iconColor,
}: {
  name: string;
  value: number;
  format: (value: number) => string;
  change: number;
  isGood?: boolean;
  icon: ElementType;
  iconColor: string;
}) {
  const shown = useSmooth(value);
  const Trend = change > 0 ? MdTrendingUp : MdTrendingDown;

  return (
    <AppCard className="relative px-[18px] pt-[22px] text-[12px] tracking-[0.03em] whitespace-nowrap">
      {name}
      <b
        className={`mt-1.5 mb-[5px] block text-[30px] leading-[1.4] font-normal tracking-[-0.01em] tabular-nums transition-colors duration-300 ${shown === value ? "" : "text-app-green"}`}
      >
        {format(shown)}
      </b>
      <span
        className={`mr-[5px] inline-flex items-center gap-1 rounded-[9px] px-[7px] py-0.5 ${
          isGood
            ? "bg-app-green-soft text-app-green"
            : "bg-app-red-soft text-app-red"
        }`}
      >
        <Trend size={13} aria-hidden="true" />
        {Math.abs(change)}%
      </span>
      vs previous period
      <Icon
        size={36}
        aria-hidden="true"
        className={`absolute top-[17px] right-[18px] rounded-[8px] p-[7px] text-white ${iconColor}`}
      />
    </AppCard>
  );
}

export default AdminFigure;
