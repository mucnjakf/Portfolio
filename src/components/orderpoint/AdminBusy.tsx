import { Fragment } from "react";
import { MdLocalFireDepartment } from "react-icons/md";
import AppCard from "./AppCard.tsx";

const Days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const Hours = Array.from({ length: 24 }, (_, hour) => hour);
const Quiet = [0, 0, 5, 0, 9, 0, 0, 12, 3, 0];
const Busy: Record<string, number> = {
  "1-16": 100,
  "2-1": 30,
  "2-15": 36,
  "3-0": 34,
  "3-2": 26,
  "3-3": 30,
  "3-14": 26,
  "3-15": 24,
  "3-16": 68,
  "3-17": 34,
  "4-3": 32,
};

function AdminBusy() {
  return (
    <AppCard className="pt-5 pr-3.5 pl-[18px]">
      <p className="flex items-center gap-[9px] text-[14px]">
        <MdLocalFireDepartment size={18} aria-hidden="true" />
        Busiest times · last 4 weeks
      </p>
      <div className="mt-[18px] grid grid-cols-[36px_repeat(24,1fr)] gap-1 text-[11.5px]">
        {Days.map((day, row) => (
          <Fragment key={day}>
            <span>{day}</span>
            {Hours.map((hour) => (
              <span
                key={hour}
                className="relative h-[21px] overflow-hidden rounded-[4px] bg-app-pick"
              >
                <span
                  style={{
                    opacity: `${Busy[`${row}-${hour}`] ?? Quiet[(row * 13 + hour * 7) % 10]}%`,
                  }}
                  className="absolute inset-0 bg-app-main"
                />
              </span>
            ))}
          </Fragment>
        ))}
      </div>
    </AppCard>
  );
}

export default AdminBusy;
