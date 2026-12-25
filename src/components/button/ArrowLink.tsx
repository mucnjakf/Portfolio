import { LuArrowRight, LuArrowUpRight } from "react-icons/lu";
import LineIcon from "../display/LineIcon.tsx";
import PageLink from "../navigation/PageLink.tsx";

function ArrowLink({
  text,
  href,
  className = "",
}: {
  text: string;
  href: string;
  className?: string;
}) {
  const isOnPage = href.startsWith("#");

  return (
    <PageLink
      href={href}
      className={`group inline-flex min-h-11 w-fit items-center gap-2.5 text-base leading-[1.3] font-medium tracking-snug active:translate-y-px ${className}`}
    >
      <span className="relative after:absolute after:inset-x-0 after:-bottom-0.5 after:origin-left after:scale-x-0 after:border-t after:border-ink after:transition-transform after:duration-240 after:ease-frame group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100">
        {text}
      </span>
      <LineIcon
        icon={isOnPage ? LuArrowRight : LuArrowUpRight}
        move={isOnPage ? "right" : "out"}
      />
    </PageLink>
  );
}

export default ArrowLink;
