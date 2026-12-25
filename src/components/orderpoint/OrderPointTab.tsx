import type { ReactNode } from "react";

function OrderPointTab({
  index,
  title,
  caption,
  panelId,
  isShown,
  onShow,
  children,
}: {
  index: number;
  title: string;
  caption: string;
  panelId: string;
  isShown: boolean;
  onShow: () => void;
  children: ReactNode;
}) {
  return (
    <div role="presentation" className="cell">
      <button
        type="button"
        role="tab"
        id={`${panelId}-tab-${index}`}
        aria-controls={panelId}
        aria-selected={isShown}
        tabIndex={isShown ? 0 : -1}
        onClick={onShow}
        className={`act grid size-full min-h-[52px] content-start gap-1 px-pad pt-4 pb-4 text-left text-sm leading-[1.3] font-medium transition-colors sm:pb-5 lg:pr-3 ${
          isShown ? "cursor-default text-ink" : "text-graphite hover:text-ink"
        }`}
      >
        {title}
        <small
          className={`text-2xs leading-[1.4] font-normal max-sm:hidden ${isShown ? "text-soft" : ""}`}
        >
          {caption}
        </small>
      </button>
      {children}
    </div>
  );
}

export default OrderPointTab;
