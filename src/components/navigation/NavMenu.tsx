import { LuArrowRight } from "react-icons/lu";
import ArrowLink from "../button/ArrowLink.tsx";
import LineIcon from "../display/LineIcon.tsx";
import ThemeToggle from "./ThemeToggle.tsx";
import { DataService } from "../../services/dataService.tsx";

// The menu on phones and tablets, under the header
function NavMenu({
  id,
  reading,
  onLeave,
}: {
  id: string;
  reading: string;
  onLeave: () => void;
}) {
  const { resume } = DataService.getProfile();

  return (
    <div
      id={id}
      className="fixed inset-x-0 top-[calc(var(--spacing-header)+var(--hair))] bottom-0 overflow-y-auto overscroll-contain bg-paper lg:hidden"
    >
      <div className="sheet min-h-full grid-rows-[1fr_auto] pb-[max(var(--spacing-margin),env(safe-area-inset-bottom))]">
        <ul className="cells auto-rows-[minmax(56px,1fr)]">
          {DataService.getSections().map((section) => (
            <li key={section.id} className="cell">
              <a
                href={`#${section.id}`}
                aria-current={reading === section.id ? "true" : undefined}
                onClick={onLeave}
                className="group act flex h-full items-center justify-between px-pad text-[clamp(24px,4.2dvh,34px)] leading-[1.1] font-medium tracking-tight text-soft hover:text-ink aria-[current]:text-ink"
              >
                {section.name}
                <LineIcon
                  icon={LuArrowRight}
                  size={22}
                  move="right"
                  className="text-graphite"
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="cell flex min-h-18 items-center justify-between pr-[calc(var(--spacing-pad)-4px)] pl-pad">
          <ArrowLink text="Resume" href={resume} />
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}

export default NavMenu;
