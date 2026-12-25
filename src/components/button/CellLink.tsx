import type { ReactNode } from "react";
import { LuArrowRight, LuArrowUpRight } from "react-icons/lu";
import LineIcon from "../display/LineIcon.tsx";
import PageLink from "../navigation/PageLink.tsx";

// A whole cell of the frame that can be pressed
function CellLink({
  href,
  label,
  className = "h-full min-h-16 py-3.5",
  children,
}: {
  href: string;
  label?: string;
  className?: string;
  children: ReactNode;
}) {
  const isOnPage = href.startsWith("#");

  return (
    <PageLink
      href={href}
      aria-label={label}
      className={`group act flex items-center justify-between gap-4 px-pad font-medium ${className}`}
    >
      {children}
      <LineIcon
        icon={isOnPage ? LuArrowRight : LuArrowUpRight}
        size={20}
        move={isOnPage ? "right" : "out"}
      />
    </PageLink>
  );
}

export default CellLink;
