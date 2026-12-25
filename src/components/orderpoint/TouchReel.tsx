import { useRef } from "react";
import CustomerStatusBar from "./CustomerStatusBar.tsx";
import { useReel } from "../../hooks/useReel.ts";
import { useTheme } from "../../hooks/useTheme.ts";
import { ScreenService } from "../../services/screenService.ts";

const Size = { width: 520, height: 1125 };
const Scale = 390 / Size.width;
const Top = 52;
const Tabs = 64;

// Screenshots of the bartender's app on a phone of 390x844. A phone is taller than they are, so
// their tabs stay at its bottom, and what is over them starts under the phone's own status bar.
function TouchReel({ id }: { id: string }) {
  const reel = useRef<HTMLDivElement>(null);
  const theme = useTheme();
  const { screens, shown, pointer, isPressing } = useReel(reel, id, Size);
  const isOnTabs = !!pointer && pointer.y > Size.height - Tabs / Scale;

  return (
    <div ref={reel} className="absolute inset-0 bg-app font-app">
      <CustomerStatusBar />

      {screens.map((screen, index) => {
        const src = ScreenService.get(screen, theme);

        return (
          <div
            key={screen}
            className={`absolute inset-0 transition-opacity duration-280 ${index === shown ? "" : "opacity-0"}`}
          >
            <div
              style={{ top: Top, bottom: Tabs }}
              className="absolute inset-x-0 overflow-hidden"
            >
              <img src={src} alt="" draggable={false} className="w-full" />
            </div>
            <div
              style={{ height: Tabs }}
              className="absolute inset-x-0 bottom-0 overflow-hidden"
            >
              <img
                src={src}
                alt=""
                draggable={false}
                className="absolute bottom-0 w-full"
              />
            </div>
          </div>
        );
      })}

      {pointer && (
        <span
          style={{
            translate: `${pointer.x * Scale}px ${
              isOnTabs
                ? 844 - (Size.height - pointer.y) * Scale
                : pointer.y * Scale + Top
            }px`,
          }}
          className="absolute top-0 left-0 transition-[translate] duration-950 ease-[cubic-bezier(0.5,0,0.15,1)]"
        >
          <span
            className={`absolute -top-[23px] -left-[23px] size-[46px] rounded-full border-[1.5px] border-white/70 bg-[rgb(120_120_128/0.4)] transition-[scale] duration-200 ${isPressing ? "scale-75" : ""}`}
          />
        </span>
      )}
    </div>
  );
}

export default TouchReel;
