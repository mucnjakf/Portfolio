import type { MouseEventHandler, ReactNode } from "react";
import PageLink from "../navigation/PageLink.tsx";

// One row of the search: a link where the entry has one, else a button
function SearchHit({
  id,
  href,
  isChosen,
  onPoint,
  onClick,
  children,
}: {
  id: string;
  href?: string;
  isChosen: boolean;
  onPoint: () => void;
  onClick: MouseEventHandler;
  children: ReactNode;
}) {
  const own = {
    id,
    role: "option",
    "aria-selected": isChosen,
    tabIndex: -1,
    onPointerMove: onPoint,
    onClick,
    className: `group grid min-h-[46px] w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-0.5 px-pad py-[9px] text-left active:bg-press ${
      isChosen ? "bg-hover shadow-[inset_2px_0_0_var(--color-ink)]" : ""
    }`,
  };

  return href ? (
    <PageLink href={href} {...own}>
      {children}
    </PageLink>
  ) : (
    <button type="button" {...own}>
      {children}
    </button>
  );
}

export default SearchHit;
