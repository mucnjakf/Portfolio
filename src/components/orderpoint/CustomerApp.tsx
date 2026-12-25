import {
  MdAdd,
  MdCreditCard,
  MdMenuBook,
  MdPayments,
  MdReceipt,
  MdSearch,
  MdShoppingCart,
  MdTableRestaurant,
} from "react-icons/md";
import AppCard from "./AppCard.tsx";
import AppLogo from "./AppLogo.tsx";
import AppPicture from "./AppPicture.tsx";
import AppStatusIcon from "./AppStatusIcon.tsx";
import AppTap from "./AppTap.tsx";
import AppTimeline from "./AppTimeline.tsx";
import AppTotal from "./AppTotal.tsx";
import CustomerLines from "./CustomerLines.tsx";
import CustomerNavButton from "./CustomerNavButton.tsx";
import CustomerPane from "./CustomerPane.tsx";
import CustomerStatusBar from "./CustomerStatusBar.tsx";
import { DataService } from "../../services/dataService.tsx";
import { FormatService } from "../../services/formatService.ts";
import { OrderDemoService } from "../../services/orderDemoService.ts";
import type { OrderAppProps } from "../../propTypes/orderAppProps.ts";

const { categories, items, statuses, table } = DataService.getOrderDemo();
const Views = ["menu", "cocktails", "pay", "track"];

// The guest's app, 390x844: pick, pay and follow the order
function CustomerApp({ state, onOpen, onAdd, onPay }: OrderAppProps) {
  const { view, cart, order, status, times, tap } = state;
  const at = Views.indexOf(view);
  const lines = OrderDemoService.getLines(state);
  const count = lines.reduce((sum, line) => sum + line.count, 0);

  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden bg-app text-left font-app text-[15px] leading-[1.4] text-app-ink select-none">
      <CustomerStatusBar />

      <div className="flex h-12 flex-none items-center gap-2.5 border-b border-app-line bg-app-card pr-3.5 pl-[18px] text-[16px]">
        <AppLogo />
        OrderPoint
        <span className="ml-auto flex items-center gap-[5px] rounded-full border border-app-line py-[5px] pr-[13px] pl-[9px] text-[14.5px]">
          <MdTableRestaurant size={18} aria-hidden="true" />
          Inside · {table}
        </span>
      </div>

      <div className="relative flex-1 overflow-hidden">
        <CustomerPane place={0 - at} title="Menu">
          <p className="mt-0.5 text-[14px] text-app-soft">
            Table {table} · What would you like?
          </p>
          <div className="my-[13px] flex h-[54px] items-center gap-2.5 rounded-[10px] border border-app-line px-[15px] text-[16px] text-app-faint">
            <MdSearch size={24} aria-hidden="true" className="text-app-soft" />
            Search categories
          </div>

          <div className="grid grid-cols-2 gap-2 text-[16px]">
            {categories.map((category, index) => {
              const content = (
                <>
                  <AppPicture
                    name={category.id}
                    className="mb-[9px] size-16 rounded-[9px]"
                  />
                  {category.name}
                  <small className="mt-[5px] text-[12.5px] text-app-soft">
                    {category.count} items
                  </small>
                </>
              );
              const className =
                "relative flex flex-col items-center rounded-[10px] border border-app-line bg-app-card pt-3 pb-3.5";

              // Only the cocktails are in the model
              return index ? (
                <div key={category.id} className={className}>
                  {content}
                </div>
              ) : (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => onOpen("cocktails")}
                  className={`${className} transition hover:border-app-main hover:bg-app-pick active:scale-98`}
                >
                  {content}
                  {tap === category.id && <AppTap />}
                </button>
              );
            })}
          </div>
        </CustomerPane>

        <CustomerPane
          place={1 - at}
          title="Cocktails"
          picture={
            <AppPicture
              name="cocktails"
              className="-mr-1 ml-[9px] size-8 rounded-[8px]"
            />
          }
          backLabel="Back to the menu"
          onBack={() => onOpen("menu")}
        >
          <p className="mt-[11px] text-[14px] text-app-soft">
            Classic &amp; signature mixed cocktails.
          </p>
          <div className="mt-[13px] mb-3 flex h-[54px] items-center gap-2.5 rounded-[10px] border border-app-line px-[15px] text-[16px] text-app-faint">
            <MdSearch size={24} aria-hidden="true" className="text-app-soft" />
            Search items
          </div>

          {items.map((item) => (
            <AppCard
              key={item.id}
              className="mb-2 flex h-[90px] items-center gap-3 px-3"
            >
              <AppPicture name={item.id} className="size-14 rounded-[9px]" />
              <div className="min-w-0 flex-1 text-[16px] leading-[1.32]">
                {item.name}
                <b className="block text-[14.5px] font-semibold">
                  {FormatService.euro(item.price)}
                </b>
                <small className="block truncate text-[12.5px] text-app-soft">
                  {item.note}
                </small>
              </div>
              <button
                type="button"
                aria-label={`Add ${item.name}`}
                onClick={() => onAdd(item.id)}
                className="relative grid size-8 flex-none place-items-center rounded-[9px] bg-app-main text-[14px] font-semibold text-app-on transition-transform duration-200 hover:scale-112 active:scale-88"
              >
                {cart[item.id] || <MdAdd size={20} aria-hidden="true" />}
                {tap === item.id && <AppTap />}
              </button>
            </AppCard>
          ))}
        </CustomerPane>

        <CustomerPane
          place={2 - at}
          title="Pay"
          backLabel="Back"
          onBack={() => onOpen("cocktails")}
        >
          <AppCard className="mt-3 px-4 py-[15px]">
            <p className="mb-1.5 text-[14px] text-app-soft">
              Table {table} · {count} {count === 1 ? "item" : "items"}
            </p>
            <CustomerLines lines={lines} />
            <AppTotal lines={lines} />
          </AppCard>
          <AppCard className="mt-3 px-4 py-[15px]">
            How do you want to pay?
            <div className="mt-[13px] grid grid-cols-2 overflow-hidden rounded-[9px] border border-app-main">
              <span className="flex h-10 items-center justify-center gap-2 bg-app-main text-app-on">
                <MdCreditCard size={19} aria-hidden="true" />
                Card
              </span>
              <span className="flex h-10 items-center justify-center gap-2">
                <MdPayments size={19} aria-hidden="true" />
                Cash
              </span>
            </div>
            <div className="relative mt-3.5 flex h-[50px] items-center justify-between rounded-[9px] border border-app-line px-3.5 text-[15.5px]">
              <small className="absolute -top-[9px] left-2.5 bg-app-card px-1.5 text-[12.5px]">
                Card number
              </small>
              4242 4242 4242 4242
              <MdCreditCard size={22} aria-hidden="true" />
            </div>
            <button
              type="button"
              onClick={onPay}
              className="relative mt-3.5 flex h-12 w-full items-center justify-center rounded-[10px] bg-app-main text-[16px] font-medium text-app-on transition hover:bg-app-hover active:scale-98"
            >
              Pay {FormatService.euro(OrderDemoService.getTotal(lines))}
              {tap === "pay" && <AppTap />}
            </button>
          </AppCard>
        </CustomerPane>

        <CustomerPane
          place={3 - at}
          title={order ? `Order #${order.number}` : ""}
          backLabel="Back to the menu"
          onBack={() => onOpen("menu")}
        >
          {order && (
            <>
              <AppCard className="mt-3 flex flex-col items-center px-4 pt-5 pb-[22px] text-center">
                <AppStatusIcon
                  key={status}
                  status={status}
                  size={46}
                  className="animate-pop"
                />
                <b className="mt-[9px] text-[20px] font-medium">
                  {statuses[status].guest}
                </b>
                <small className="mt-1 text-[14px] text-app-soft">
                  {statuses[status].note}
                </small>
              </AppCard>
              <AppCard className="mt-3 px-4 py-[15px]">
                <AppTimeline status={status} times={times} />
              </AppCard>
              <AppCard className="mt-3 px-4 py-[15px]">
                <CustomerLines lines={order.lines} />
                <AppTotal lines={order.lines} />
              </AppCard>
            </>
          )}
        </CustomerPane>
      </div>

      <div className="grid h-[82px] flex-none grid-cols-4 border-t border-app-line bg-app-card px-1.5 pt-2.5 text-[12.5px]">
        <CustomerNavButton
          text="Menu"
          icon={MdMenuBook}
          isCurrent={at < 2}
          isHere={view === "menu"}
          onClick={() => onOpen("menu")}
        />
        <CustomerNavButton
          text="Cart"
          icon={MdShoppingCart}
          badge={count}
          isCurrent={view === "pay"}
          isEmpty={!count}
          isTapped={tap === "cart"}
          onClick={() => onOpen("pay")}
        />
        <CustomerNavButton
          text="Orders"
          icon={MdReceipt}
          badge={order && status < statuses.length - 1 ? 1 : 0}
          isCurrent={view === "track"}
          isEmpty={!order}
          onClick={() => onOpen("track")}
        />
        <span className="flex flex-col items-center gap-[3px] self-start text-app-soft">
          <MdTableRestaurant size={24} aria-hidden="true" />
          Visit
        </span>
      </div>

      <div className="absolute bottom-2 left-1/2 h-[5px] w-[134px] -translate-x-1/2 rounded-full bg-app-ink" />
    </div>
  );
}

export default CustomerApp;
