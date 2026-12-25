import AdminApp from "./AdminApp.tsx";
import BarApp from "./BarApp.tsx";
import CustomerApp from "./CustomerApp.tsx";
import DevicePlace from "./DevicePlace.tsx";
import ScreenReel from "./ScreenReel.tsx";
import TouchReel from "./TouchReel.tsx";
import Laptop from "../devices/Laptop.tsx";
import Phone from "../devices/Phone.tsx";
import Tablet from "../devices/Tablet.tsx";
import Till from "../devices/Till.tsx";
import { OrderDemoService } from "../../services/orderDemoService.ts";
import type { OrderAppProps } from "../../propTypes/orderAppProps.ts";

// The devices of one slide: working models where an app was rebuilt, screenshots elsewhere
function OrderPointSlide({ id, app }: { id: string; app: OrderAppProps }) {
  const { state } = app;

  switch (id) {
    case "customer":
      return (
        <>
          {/* The same guest before and after: the menu, and the order once it is paid */}
          <DevicePlace className="bottom-[-22cqh] left-[17%] w-[min(22cqw,36cqh)] max-sm:hidden lg:left-[22%]">
            <div inert>
              <Phone>
                <CustomerApp {...app} state={OrderDemoService.getEmpty()} />
              </Phone>
            </div>
          </DevicePlace>
          <DevicePlace className="bottom-[-22cqh] left-[83%] w-[min(22cqw,36cqh)] max-sm:hidden lg:left-[78%]">
            <div inert>
              <Phone>
                <CustomerApp
                  {...app}
                  state={
                    state.order
                      ? { ...state, view: "track", tap: "" }
                      : OrderDemoService.getStill()
                  }
                />
              </Phone>
            </div>
          </DevicePlace>
          <DevicePlace className="bottom-11 left-1/2 w-[41cqh]">
            <Phone>
              <CustomerApp {...app} />
            </Phone>
          </DevicePlace>
        </>
      );

    case "bar":
      return (
        <DevicePlace className="bottom-[29cqh] left-1/2 w-[min(104cqw,140cqh)] sm:bottom-[11cqh] sm:w-[min(70cqw,118cqh)]">
          <Tablet>
            <BarApp {...app} />
          </Tablet>
        </DevicePlace>
      );

    case "service":
      return (
        <>
          <DevicePlace className="bottom-[39cqh] left-1/2 w-[min(96cqw,70cqh)] sm:bottom-[8cqh] sm:left-[61%] sm:w-[min(54cqw,98cqh)]">
            <Till>
              <ScreenReel id="register" />
            </Till>
          </DevicePlace>
          <DevicePlace className="bottom-[8cqh] left-[76%] w-[min(36cqw,27cqh)] sm:bottom-[6cqh] sm:left-[21%] sm:w-[min(20cqw,38cqh)]">
            <Phone>
              <TouchReel id="bartender" />
            </Phone>
          </DevicePlace>
        </>
      );

    case "admin":
    case "management":
      return (
        <DevicePlace className="bottom-[31cqh] left-1/2 w-[min(112cqw,150cqh)] sm:bottom-[8cqh] sm:w-[min(74cqw,146cqh)]">
          <Laptop>
            <ScreenReel id={id} />
          </Laptop>
        </DevicePlace>
      );

    default:
      return (
        <>
          <DevicePlace className="bottom-[49cqh] left-1/2 w-[min(100cqw,84cqh)] sm:bottom-[10cqh] sm:w-[min(66cqw,132cqh)]">
            <Laptop>
              <AdminApp state={state} />
            </Laptop>
          </DevicePlace>
          <DevicePlace className="bottom-[18cqh] left-[35%] w-[62cqw] sm:bottom-[6cqh] sm:left-[21%] sm:w-[min(33cqw,64cqh)]">
            <Tablet>
              <BarApp {...app} />
            </Tablet>
          </DevicePlace>
          <DevicePlace className="bottom-[13cqh] left-[81%] w-[30cqw] sm:bottom-[5cqh] sm:left-[82%] sm:w-[min(13cqw,30cqh)]">
            <Phone>
              <CustomerApp {...app} />
            </Phone>
          </DevicePlace>
        </>
      );
  }
}

export default OrderPointSlide;
