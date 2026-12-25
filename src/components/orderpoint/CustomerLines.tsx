import AppPicture from "./AppPicture.tsx";
import { FormatService } from "../../services/formatService.ts";
import type { OrderDemoLine } from "../../types/orderDemoLine.ts";

function CustomerLines({ lines }: { lines: OrderDemoLine[] }) {
  return lines.map((line) => (
    <div key={line.id} className="flex items-center gap-2 py-1 text-[15.5px]">
      <AppPicture name={line.id} className="size-6 rounded-[6px]" />
      <span>
        <b className="font-semibold">{line.count}×</b> {line.name}
      </span>
      <span className="ml-auto text-[14.5px] text-app-soft">
        {FormatService.euro(line.price * line.count)}
      </span>
    </div>
  ));
}

export default CustomerLines;
