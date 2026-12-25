import type { ReactNode } from "react";
import { LuArrowRight, LuArrowUpRight } from "react-icons/lu";
import LineIcon from "../display/LineIcon.tsx";
import PageLink from "../navigation/PageLink.tsx";

// The label stands above the value where both don't fit next to each other
function ContactRow({
  label,
  href,
  children,
}: {
  label: string;
  href: string;
  children: ReactNode;
}) {
  const isAway = !/^(mailto:|tel:)/.test(href);

  return (
    <PageLink
      href={href}
      className="group @container act grid h-full min-h-[82px] grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-0.5 px-pad py-4 sm:max-lg:grid-cols-[9.5rem_minmax(0,1fr)_auto] min-[80rem]:grid-cols-[9.5rem_minmax(0,1fr)_auto]"
    >
      <span className="text-xs text-graphite">{label}</span>
      <strong className="col-start-1 text-lg wrap-anywhere sm:max-lg:col-start-2 min-[80rem]:col-start-2">
        {children}
      </strong>
      <LineIcon
        icon={isAway ? LuArrowUpRight : LuArrowRight}
        size={20}
        move={isAway ? "out" : "right"}
        className="col-start-2 row-span-2 row-start-1 sm:max-lg:col-start-3 sm:max-lg:row-span-1 min-[80rem]:col-start-3 min-[80rem]:row-span-1"
      />
    </PageLink>
  );
}

export default ContactRow;
