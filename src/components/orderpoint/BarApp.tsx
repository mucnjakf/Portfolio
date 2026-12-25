import {
  MdBlock,
  MdCheck,
  MdCheckCircle,
  MdLocalBar,
  MdMenuBook,
  MdPerson,
  MdReceipt,
  MdSchedule,
  MdSearch,
  MdTableRestaurant,
} from "react-icons/md";
import AppCard from "./AppCard.tsx";
import AppHeader from "./AppHeader.tsx";
import AppTap from "./AppTap.tsx";
import AppTimeline from "./AppTimeline.tsx";
import AppTotal from "./AppTotal.tsx";
import BarOrder from "./BarOrder.tsx";
import { DataService } from "../../services/dataService.tsx";
import type { OrderAppProps } from "../../propTypes/orderAppProps.ts";

const { queue } = DataService.getOrderDemo();
const Actions = [
  { text: "Accept", icon: MdCheck },
  { text: "Start preparing", icon: MdLocalBar },
  { text: "Complete", icon: MdCheck },
];
const Pages = [
  { text: "Orders", icon: MdReceipt },
  { text: "Tables", icon: MdTableRestaurant },
  { text: "My shift", icon: MdSchedule },
  { text: "Menu", icon: MdMenuBook },
  { text: "Account", icon: MdPerson },
];
const Done = 14;

// The bar's app, 1280x800: the queue on the left, one order on the right
function BarApp({ state, onNext }: OrderAppProps) {
  const { order, status, times, tap } = state;
  const isServed = status === Actions.length;
  // Accepted orders are the bartender's own
  const isMine = status > 0 && !isServed;
  const tabs = [
    { text: "Queue", count: queue.length + (status === 0 ? 1 : 0) },
    { text: "Mine", count: isMine ? 1 : 0 },
    { text: "Done", count: Done + (isServed ? 1 : 0) },
  ];
  const list =
    order && isMine
      ? [order]
      : [...queue, ...(order && status === 0 ? [order] : [])];
  const shown = order ?? queue[0];
  const { text, icon: Icon } = Actions[Math.max(status, 0)] ?? Actions[0];

  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden bg-app text-left font-app text-[15px] leading-[1.4] text-app-ink select-none">
      <div className="h-[49px] flex-none">
        <AppHeader name="Bar">
          <span className="ml-auto flex items-center gap-1.5 text-[13px]">
            <span className="size-2 rounded-full bg-app-green" />
            Live
          </span>
        </AppHeader>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-[516px_1fr] gap-3 px-3 py-3.5">
        <div>
          <p className="mb-3.5 text-[20px] leading-[1.4] font-medium">Orders</p>
          <AppCard className="flex h-10 items-center gap-2.5 px-[15px] text-app-faint">
            <MdSearch size={22} aria-hidden="true" />
            Order number or table
          </AppCard>
          <AppCard className="my-3 grid h-[41px] grid-cols-3">
            {tabs.map((tab, index) => (
              <span
                key={tab.text}
                className={`flex items-center justify-center gap-2 border-b-2 text-[14.5px] ${
                  index === Number(isMine)
                    ? "border-app-main text-app-ink"
                    : "border-transparent text-app-soft"
                }`}
              >
                {tab.text}
                <span className="min-w-6 rounded-full bg-app-tile px-[7px] py-px text-center text-[12.5px]">
                  {tab.count}
                </span>
              </span>
            ))}
          </AppCard>

          {list.map((item) => (
            <div
              key={item.number}
              className={`mb-3 rounded-[10px] border p-3 transition-colors duration-300 ${
                item === shown
                  ? "border-app-main bg-app-pick"
                  : "border-app-line bg-app-card"
              } ${item === order && status === 0 ? "animate-arrive" : ""}`}
            >
              <BarOrder order={item} status={item === order ? status : 0} />
            </div>
          ))}
        </div>

        <div className="pt-[37px]">
          <AppCard className="mb-3 p-4">
            <BarOrder order={shown} status={Math.max(status, 0)} isLarge />
            <AppTotal lines={shown.lines} />
          </AppCard>
          <AppCard className="mb-3 p-4">
            <AppTimeline
              status={Math.max(status, 0)}
              times={order ? times : ["12:04 PM"]}
              isBar
            />
          </AppCard>
          <AppCard className="grid auto-cols-fr grid-flow-col gap-3 p-3 text-[15.5px] font-medium">
            {isServed ? (
              <span className="flex h-[42px] items-center justify-center gap-[9px] rounded-[9px] bg-app-green-soft text-app-green">
                <MdCheckCircle size={20} aria-hidden="true" />
                Served to Table {shown.table}
              </span>
            ) : (
              <>
                {status < 1 && (
                  <span className="flex h-[42px] items-center justify-center gap-[9px] rounded-[9px] border border-app-red text-app-red">
                    <MdBlock size={20} aria-hidden="true" />
                    Decline
                  </span>
                )}
                {/* The orders of the other tables are only there to look at */}
                <button
                  type="button"
                  disabled={!order}
                  onClick={onNext}
                  className="relative flex h-[42px] items-center justify-center gap-[9px] rounded-[9px] bg-app-main text-app-on transition enabled:hover:bg-app-hover enabled:active:scale-98"
                >
                  <Icon size={20} aria-hidden="true" />
                  {text}
                  {tap === "next" && <AppTap />}
                </button>
              </>
            )}
          </AppCard>
        </div>
      </div>

      <div className="grid h-16 flex-none grid-cols-5 border-t border-app-line bg-app-card pt-[9px] text-[12.5px] text-app-soft">
        {Pages.map(({ text: page, icon: PageIcon }, index) => (
          <span
            key={page}
            className={`flex flex-col items-center gap-1 ${index ? "" : "text-app-ink"}`}
          >
            <PageIcon size={23} aria-hidden="true" />
            {page}
          </span>
        ))}
      </div>
    </div>
  );
}

export default BarApp;
