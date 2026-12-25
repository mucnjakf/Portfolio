import {
  MdBolt,
  MdHourglassEmpty,
  MdLocalBar,
  MdThumbUp,
  MdTimer,
} from "react-icons/md";
import AppCard from "./AppCard.tsx";
import { useSmooth } from "../../hooks/useSmooth.ts";
import { FormatService } from "../../services/formatService.ts";

const Icon = "size-[22px] rounded-[6px] p-[3px] text-white";

// How many orders are at each step, and what the day has brought so far
function AdminNow({ status, total }: { status: number; total: number }) {
  const revenue = useSmooth(62.2 + total);
  const isPaid = status >= 0;
  const steps = [
    { name: "Pending", icon: MdHourglassEmpty, color: "bg-[#ff9500]" },
    { name: "Accepted", icon: MdThumbUp, color: "bg-[#2196f3]" },
    { name: "Active", icon: MdLocalBar, color: "bg-[#111]" },
  ];
  const today = [
    { name: "Orders", value: 20 + Number(isPaid) },
    { name: "Completed", value: 11 + Number(status === 3) },
    { name: "Revenue", value: FormatService.euro(revenue) },
    {
      name: "Average order",
      value: FormatService.euro(revenue / (9 + Number(isPaid))),
    },
  ];

  return (
    <AppCard className="col-start-4 row-span-2 row-start-3 px-[18px] py-5">
      <p className="mb-3.5 flex items-center gap-[9px] text-[14px]">
        <MdBolt size={18} aria-hidden="true" />
        Right now
      </p>

      {steps.map(({ name, icon: StepIcon, color }, index) => (
        <AppCard
          key={name}
          className="mb-2 flex h-[51px] items-center gap-[11px] px-[11px] text-[13.5px]"
        >
          <StepIcon aria-hidden="true" className={`${Icon} ${color}`} />
          {name}
          <b className="ml-auto text-[18px] font-medium">
            {[2, 0, 2][index] + Number(status === index)}
          </b>
        </AppCard>
      ))}
      <AppCard className="mb-2 flex h-[51px] items-center gap-[11px] px-[11px] text-[13.5px]">
        <MdTimer aria-hidden="true" className={`${Icon} bg-[#f0437a]`} />
        Longest wait
        <span className="ml-auto text-[14px]">9 min ago</span>
      </AppCard>

      <p className="mt-[22px] mb-3 text-[12px] tracking-[0.03em]">
        Today so far
      </p>
      <div className="grid grid-cols-2 gap-2">
        {today.map((figure) => (
          <AppCard
            key={figure.name}
            className="px-[11px] py-[13px] text-[11.5px]"
          >
            {figure.name}
            <b className="mt-1.5 block text-[18px] font-medium tabular-nums">
              {figure.value}
            </b>
          </AppCard>
        ))}
      </div>
    </AppCard>
  );
}

export default AdminNow;
