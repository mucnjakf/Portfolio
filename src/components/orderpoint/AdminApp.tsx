import {
  MdCheckCircle,
  MdHourglassEmpty,
  MdPayments,
  MdReceipt,
  MdSearch,
  MdShoppingBasket,
  MdTimer,
} from "react-icons/md";
import AdminBusy from "./AdminBusy.tsx";
import AdminFigure from "./AdminFigure.tsx";
import AdminNav from "./AdminNav.tsx";
import AdminNow from "./AdminNow.tsx";
import AdminRevenue from "./AdminRevenue.tsx";
import AdminSales from "./AdminSales.tsx";
import AppHeader from "./AppHeader.tsx";
import { FormatService } from "../../services/formatService.ts";
import { OrderDemoService } from "../../services/orderDemoService.ts";
import type { OrderDemoState } from "../../types/orderDemoState.ts";

const Ranges = ["Today", "7 days", "30 days"];
const Revenue = 289.2;

function toCount(value: number) {
  return `${Math.round(value)}`;
}

// The owner's dashboard, 1280x800. It takes the order in as soon as the guest has paid.
function AdminApp({ state }: { state: OrderDemoState }) {
  const { order, status } = state;
  const total = order ? OrderDemoService.getTotal(order.lines) : 0;
  const paid = order ? 1 : 0;

  return (
    <div className="absolute inset-0 grid grid-cols-[213px_1fr] grid-rows-[57px_1fr] overflow-hidden bg-app text-left font-app text-[15px] leading-[1.4] text-app-ink select-none">
      <div className="col-span-2">
        <AppHeader name="Admin">
          <span className="ml-auto flex items-center gap-4 pr-2 text-[14px]">
            <MdSearch size={21} aria-hidden="true" />
            ⌘K
            <MdCheckCircle
              size={21}
              aria-hidden="true"
              className="text-app-green"
            />
          </span>
        </AppHeader>
      </div>

      <AdminNav />

      <div className="relative grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[44px_137px_307px_1fr] gap-[11px] overflow-hidden px-[11px] pt-2.5">
        <div className="col-span-4 flex items-center justify-between text-[30px]">
          Dashboard
          <span className="grid grid-cols-[repeat(3,85px)] overflow-hidden rounded-[9px] border border-app-main text-center text-[13px] leading-9">
            {Ranges.map((range, index) => (
              <span
                key={range}
                className={index === 1 ? "bg-app-main text-app-on" : ""}
              >
                {range}
              </span>
            ))}
          </span>
        </div>

        <AdminFigure
          name="Revenue"
          value={Revenue + total}
          format={FormatService.euro}
          change={-36}
          icon={MdPayments}
          iconColor="bg-[#00b84c]"
        />
        <AdminFigure
          name="Orders"
          value={70 + paid}
          format={toCount}
          change={159}
          icon={MdReceipt}
          iconColor="bg-[#111]"
        />
        <AdminFigure
          name="Average order"
          value={(Revenue + total) / (35 + paid)}
          format={FormatService.euro}
          change={-65}
          icon={MdShoppingBasket}
          iconColor="bg-[#2196f3]"
        />
        <AdminFigure
          name="Service time"
          value={197}
          format={(value) => `${toCount(value)} min`}
          change={-83}
          isGood
          icon={MdTimer}
          iconColor="bg-[#ff9500]"
        />

        <AdminRevenue today={62.2 + total} />
        <AdminNow status={status} total={total} />

        <div className="col-span-3 grid grid-cols-[451px_minmax(0,1fr)] gap-[11px]">
          <AdminBusy />
          <AdminSales cocktails={total} />
        </div>

        <div
          className={`absolute right-4 bottom-[18px] z-5 flex items-center gap-3 rounded-[12px] bg-app-main py-3.5 pr-5 pl-[15px] text-[15px] text-app-on transition duration-500 ease-out ${status === 0 ? "" : "translate-y-[26px] opacity-0"}`}
        >
          <MdHourglassEmpty size={22} aria-hidden="true" />
          {order &&
            `Order #${order.number}, Table ${order.table}, ${FormatService.euro(total)}`}
        </div>
      </div>
    </div>
  );
}

export default AdminApp;
