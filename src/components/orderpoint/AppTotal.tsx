import { FormatService } from "../../services/formatService.ts";
import { OrderDemoService } from "../../services/orderDemoService.ts";
import type { OrderDemoLine } from "../../types/orderDemoLine.ts";

function AppTotal({ lines }: { lines: OrderDemoLine[] }) {
  return (
    <div className="mt-[9px] flex justify-between border-t border-app-line pt-[11px] text-[20px] font-medium">
      <span>Total</span>
      <span>{FormatService.euro(OrderDemoService.getTotal(lines))}</span>
    </div>
  );
}

export default AppTotal;
