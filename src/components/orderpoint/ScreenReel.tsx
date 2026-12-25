import { useRef } from "react";
import { useReel } from "../../hooks/useReel.ts";
import { useTheme } from "../../hooks/useTheme.ts";
import { ScreenService } from "../../services/screenService.ts";

const Size = { width: 1600, height: 1000 };
const Scale = 1280 / Size.width;

// Screenshots of OrderPoint on a screen of 1280x800, with a mouse that goes from one to the next
function ScreenReel({ id }: { id: string }) {
  const reel = useRef<HTMLDivElement>(null);
  const theme = useTheme();
  const { screens, shown, pointer, isPressing } = useReel(reel, id, Size);

  return (
    <div ref={reel} className="absolute inset-0 bg-app">
      {screens.map((screen, index) => (
        <img
          key={screen}
          src={ScreenService.get(screen, theme)}
          alt=""
          draggable={false}
          className={`absolute inset-0 size-full transition-opacity duration-340 ${index === shown ? "" : "opacity-0"}`}
        />
      ))}

      {pointer && (
        <span
          style={{ translate: `${pointer.x * Scale}px ${pointer.y * Scale}px` }}
          className="absolute top-0 left-0 transition-[translate] duration-950 ease-[cubic-bezier(0.5,0,0.15,1)]"
        >
          <span
            className={`absolute -top-[15px] -left-[15px] size-10 rounded-full bg-app-blue/40 ${isPressing ? "scale-150 opacity-0 transition-[scale,opacity] duration-500 ease-out" : "scale-20"}`}
          />
          <svg viewBox="0 0 26 26" className="relative size-[26px]">
            <path
              d="M5 2.5 21.5 14l-7.2 1.2L10.6 22Z"
              fill="#111"
              stroke="#fff"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      )}
    </div>
  );
}

export default ScreenReel;
