import type { ElementType } from "react";
import AppTap from "./AppTap.tsx";

// "isCurrent" marks the part of the app that is open, "isHere" that there is nothing to go to
function CustomerNavButton({
  text,
  icon: Icon,
  badge = 0,
  isCurrent,
  isHere = isCurrent,
  isEmpty = false,
  isTapped = false,
  onClick,
}: {
  text: string;
  icon: ElementType;
  badge?: number;
  isCurrent: boolean;
  isHere?: boolean;
  isEmpty?: boolean;
  isTapped?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      disabled={isEmpty}
      onClick={onClick}
      className={`group relative flex flex-col items-center gap-[3px] self-start transition-colors ${
        isCurrent ? "text-app-ink" : "text-app-soft enabled:hover:text-app-ink"
      } ${isHere ? "cursor-default" : ""}`}
    >
      <Icon
        size={24}
        aria-hidden="true"
        className={`transition-transform duration-200 ${isHere ? "" : "group-enabled:group-hover:-translate-y-0.5"}`}
      />
      <span
        className={`absolute -top-[5px] left-1/2 ml-[3px] grid h-5 min-w-5 place-items-center rounded-[10px] bg-app-main text-[12px] leading-none font-semibold text-app-on transition-transform duration-350 ease-out ${badge ? "" : "scale-0"}`}
      >
        {badge || ""}
      </span>
      {text}
      {isTapped && <AppTap />}
    </button>
  );
}

export default CustomerNavButton;
