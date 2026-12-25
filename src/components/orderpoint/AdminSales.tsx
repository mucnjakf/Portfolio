import { MdDonutLarge } from "react-icons/md";
import AppCard from "./AppCard.tsx";
import { useSmooth } from "../../hooks/useSmooth.ts";
import { DataService } from "../../services/dataService.tsx";
import { FormatService } from "../../services/formatService.ts";

const { sales } = DataService.getOrderDemo();
const Colors = [
  "text-app-main",
  "text-[#2196f3]",
  "text-[#00c853]",
  "text-[#ff9800]",
  "text-[#f0437a]",
];
const Round = 2 * Math.PI * 48;

function AdminSales({ cocktails }: { cocktails: number }) {
  const shown = useSmooth(sales[0].total + cocktails);
  const totals = sales.map((sale, index) => (index ? sale.total : shown));
  const sum = totals.reduce((a, b) => a + b);

  return (
    <AppCard className="pt-5 pr-3.5 pl-[18px]">
      <p className="flex items-center gap-[9px] text-[14px]">
        <MdDonutLarge size={18} aria-hidden="true" />
        Revenue by category
      </p>
      <div className="mt-[26px] flex items-center gap-[15px] text-[13px]">
        <svg
          viewBox="0 0 120 120"
          className="size-[142px] flex-none fill-app-ink"
        >
          {totals.map((total, index) => {
            const before = totals.slice(0, index).reduce((a, b) => a + b, 0);

            return (
              <circle
                key={index}
                cx="60"
                cy="60"
                r="48"
                strokeWidth="19"
                strokeDasharray={`${Math.max((total / sum) * Round - 1.2, 0)} ${Round}`}
                strokeDashoffset={(-before / sum) * Round}
                transform="rotate(-90 60 60)"
                className={`fill-none stroke-current ${Colors[index]}`}
              />
            );
          })}
          <text x="60" y="56" textAnchor="middle" fontSize="10">
            Total
          </text>
          <text x="60" y="71" textAnchor="middle" fontSize="12.5">
            {FormatService.euro(sum)}
          </text>
        </svg>

        <ul className="flex-1">
          {sales.map((sale, index) => (
            <li
              key={sale.name}
              className="mb-2.5 flex items-center gap-[7px] whitespace-nowrap"
            >
              <span
                className={`size-[9px] rounded-full bg-current ${Colors[index]}`}
              />
              {sale.name}
              <span className="ml-auto pl-[5px] tabular-nums">
                {FormatService.euro(totals[index])}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </AppCard>
  );
}

export default AdminSales;
