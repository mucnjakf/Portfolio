import AppPicture from "./AppPicture.tsx";
import AppStatusTag from "./AppStatusTag.tsx";
import { FormatService } from "../../services/formatService.ts";
import { OrderDemoService } from "../../services/orderDemoService.ts";
import type { OrderDemoOrder } from "../../types/orderDemoOrder.ts";

// An order in the bar's list, or a larger one with its prices
function BarOrder({
  order,
  status,
  isLarge = false,
}: {
  order: OrderDemoOrder;
  status: number;
  isLarge?: boolean;
}) {
  return (
    <>
      <div
        className={`grid grid-cols-[auto_1fr_auto] items-center gap-3 border-b border-app-line ${isLarge ? "pb-3 text-[20px]" : "pb-[9px] text-[15.5px]"}`}
      >
        <b
          className={`grid w-18 place-items-center rounded-[9px] bg-app-tile text-[20px] font-semibold ${isLarge ? "h-13" : "h-[58px]"}`}
        >
          #{order.number}
        </b>
        <span>
          Table {order.table}
          <small className="mt-px block text-[12.5px] text-app-soft">
            {order.ago}
          </small>
        </span>
        <span className="text-right text-[20px] font-medium">
          {FormatService.euro(OrderDemoService.getTotal(order.lines))}
          <br />
          <AppStatusTag status={status} />
        </span>
      </div>

      {order.lines.map((line) => (
        <div
          key={line.id}
          className={`flex items-center gap-[9px] text-[15.5px] ${isLarge ? "mt-3" : "mt-2"}`}
        >
          <AppPicture
            name={line.id}
            className={
              isLarge ? "size-10 rounded-[8px]" : "size-6 rounded-[6px]"
            }
          />
          <span>
            <b className="font-semibold">{line.count}×</b> {line.name}
          </span>
          {isLarge && (
            <span className="ml-auto text-[14px] text-app-soft">
              {FormatService.euro(line.price * line.count)}
            </span>
          )}
        </div>
      ))}
    </>
  );
}

export default BarOrder;
