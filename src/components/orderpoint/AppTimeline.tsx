import AppStatusIcon from "./AppStatusIcon.tsx";
import { DataService } from "../../services/dataService.tsx";

const { statuses } = DataService.getOrderDemo();

// What the order has been through, and what is still to come
function AppTimeline({
  status,
  times,
  isBar = false,
}: {
  status: number;
  times: string[];
  isBar?: boolean;
}) {
  return (
    <ul>
      {statuses.map((step, index) => {
        const isReached = index <= status;

        return (
          <li
            key={step.guest}
            className={`flex items-center gap-3 py-1 transition-colors duration-400 ${isReached ? "text-app-ink" : "text-app-faint"}`}
          >
            <AppStatusIcon status={index} size={20} isReached={isReached} />
            {isBar ? step.bar : step.guest}
            <small className="ml-auto text-[12.5px] text-app-soft">
              {isReached ? `Today ${times[index]}` : "Not yet"}
            </small>
          </li>
        );
      })}
    </ul>
  );
}

export default AppTimeline;
