import { DataService } from "../../services/dataService.tsx";

const { statuses } = DataService.getOrderDemo();
const Colors = [
  "bg-app-amber-soft text-app-amber",
  "bg-app-blue-soft text-app-blue",
  "bg-app-pick text-app-ink",
  "bg-app-green-soft text-app-green",
];

function AppStatusTag({ status }: { status: number }) {
  return (
    <span
      className={`mt-1 inline-block rounded-full px-[9px] py-1 text-[12.5px] leading-[1.4] font-medium ${Colors[status]}`}
    >
      {statuses[status].bar}
    </span>
  );
}

export default AppStatusTag;
