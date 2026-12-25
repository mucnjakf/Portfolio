import { useId } from "react";
import { MdTrendingUp } from "react-icons/md";
import AppCard from "./AppCard.tsx";
import { useSmooth } from "../../hooks/useSmooth.ts";

const Days = [9, 10, 11, 12, 13, 14, 15];

function getY(value: number) {
  return 212 - value * 0.98;
}

function AdminRevenue({ today }: { today: number }) {
  const shown = useSmooth(today);
  const shade = useId();
  const line = `M40 ${getY(0)}H388C440 ${getY(0)} 452 ${getY(120)} 504 ${getY(120)}S586 ${getY(114)} 620 ${getY(104)}S690 ${getY(shown + 14)} 736 ${getY(shown)}`;

  return (
    <AppCard className="col-span-3 px-5 pt-[18px]">
      <p className="flex items-center gap-[9px] text-[14px]">
        <MdTrendingUp size={18} aria-hidden="true" />
        Revenue · 7 days
      </p>
      <svg
        viewBox="0 0 740 246"
        className="h-[246px] w-full overflow-visible fill-app-ink text-[11.5px]"
      >
        <defs>
          <linearGradient id={shade} x1="0" x2="0" y1="0" y2="1">
            <stop
              offset="0"
              stopOpacity="0.5"
              className="[stop-color:var(--color-app-main)]"
            />
            <stop
              offset="1"
              stopOpacity="0.02"
              className="[stop-color:var(--color-app-main)]"
            />
          </linearGradient>
        </defs>
        {[0, 50, 100, 150, 200].map((value) => (
          <g key={value}>
            <text x="0" y={getY(value) + 4}>
              €{value}
            </text>
            <path
              d={`M40 ${getY(value)}H738`}
              strokeDasharray="3 5"
              className="stroke-app-line"
            />
          </g>
        ))}
        {Days.map((day, index) => (
          <text
            key={day}
            x={40 + index * 116}
            y="236"
            textAnchor={index === Days.length - 1 ? "end" : "middle"}
          >
            Oct {day}
          </text>
        ))}
        <path d={`${line}V${getY(0)}H40Z`} fill={`url(#${shade})`} />
        <path
          d={line}
          strokeWidth="2.6"
          className="fill-none stroke-app-main"
        />
        <circle cx="736" cy={getY(shown)} r="5" className="fill-app-main" />
      </svg>
    </AppCard>
  );
}

export default AdminRevenue;
