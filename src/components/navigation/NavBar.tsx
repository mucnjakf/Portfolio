import { useEffect, useRef, useState } from "react";
import { LuArrowUpRight, LuSearch } from "react-icons/lu";
import LineIcon from "../display/LineIcon.tsx";
import HeaderCell from "./HeaderCell.tsx";
import NavBrand from "./NavBrand.tsx";
import NavLinks from "./NavLinks.tsx";
import NavMenu from "./NavMenu.tsx";
import PageLink from "./PageLink.tsx";
import ThemeToggle from "./ThemeToggle.tsx";
import { useMediaQuery } from "../../hooks/useMediaQuery.ts";
import { useReading } from "../../hooks/useReading.ts";
import { useScrollLock } from "../../hooks/useScrollLock.ts";
import { DataService } from "../../services/dataService.tsx";

const Sections = DataService.getSections().map((section) => section.id);
const SearchKeys = /Mac/.test(navigator.userAgent) ? "⌘ K" : "Ctrl K";

// The header stands on its line, so what is pointed at is marked below, not above
const LineBelow =
  "after:top-auto after:-bottom-hair focus-visible:-outline-offset-6";

function NavBar({ onSearch }: { onSearch: () => void }) {
  const { resume } = DataService.getProfile();
  const isWide = useMediaQuery("(min-width: 60rem)");
  const [isMenuAsked, setIsMenuAsked] = useState(false);
  const isMenuOpen = isMenuAsked && !isWide;
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  // The closing section has no link of its own
  const passed = useReading([...Sections, "contact"]);
  const reading = passed === "contact" ? "" : passed;

  useScrollLock(isMenuOpen);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuAsked(false);
        menuButton.current?.focus();
      }
    };
    // It also closes when the focus goes on to the page behind it
    const leave = (event: FocusEvent) => {
      if (!header.current?.contains(event.target as Node)) {
        setIsMenuAsked(false);
      }
    };

    window.addEventListener("keydown", close);
    document.addEventListener("focusin", leave);

    return () => {
      window.removeEventListener("keydown", close);
      document.removeEventListener("focusin", leave);
    };
  }, [isMenuOpen]);

  return (
    <header
      ref={header}
      className="sticky top-0 z-20 mb-hair bg-paper after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:border-t after:border-rule"
    >
      <div className="sheet">
        <div className="cells h-header grid-cols-[minmax(0,1fr)_auto_auto] grid-rows-[100%] lg:grid-cols-[auto_minmax(0,1fr)_min(66vw-546px,220px)_auto_auto]">
          <HeaderCell>
            <NavBrand />
          </HeaderCell>

          <HeaderCell className="hidden lg:block">
            <NavLinks reading={reading} className="h-full" />
          </HeaderCell>

          <HeaderCell className="lg:@container">
            <button
              type="button"
              onClick={onSearch}
              aria-label={`Search, ${SearchKeys}`}
              aria-keyshortcuts="Control+K Meta+K"
              className={`group act flex h-full w-full min-w-header items-center justify-center gap-2.5 text-sm font-medium text-graphite hover:text-ink max-[21.5rem]:min-w-13 lg:min-w-0 @min-[118px]:justify-start @min-[118px]:px-[clamp(14px,14cqw-4px,24px)] ${LineBelow}`}
            >
              <LineIcon
                icon={LuSearch}
                className="group-hover:-translate-y-0.5"
              />
              <span className="hidden @min-[118px]:inline">Search</span>
              <kbd className="ml-auto hidden min-w-11 py-[5px] text-center font-sans text-[12px] leading-[1.2] font-normal outline outline-(length:--hair) outline-rule transition-[outline-color] group-hover:outline-ink @min-[190px]:inline-block">
                {SearchKeys}
              </kbd>
            </button>
          </HeaderCell>

          <HeaderCell className="hidden lg:block">
            <PageLink
              href={resume}
              className={`group act flex h-full items-center gap-2.5 px-[clamp(14px,1.6vw,24px)] text-sm font-medium ${LineBelow}`}
            >
              Resume
              <LineIcon icon={LuArrowUpRight} move="out" />
            </PageLink>
          </HeaderCell>

          <HeaderCell className="hidden place-items-center px-3 lg:grid">
            <ThemeToggle />
          </HeaderCell>

          <HeaderCell className="lg:hidden">
            <button
              ref={menuButton}
              type="button"
              onClick={() => setIsMenuAsked(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close the menu" : "Menu"}
              aria-expanded={isMenuOpen}
              aria-controls="menu"
              className={`group act grid h-full w-full min-w-header place-items-center max-[21.5rem]:min-w-13 ${LineBelow}`}
            >
              {/* Two lines that cross into the closing mark */}
              <span
                className={`relative h-2.5 w-6 before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:bg-ink before:transition-transform before:duration-240 before:ease-frame after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-ink after:transition-transform after:duration-240 after:ease-frame ${
                  isMenuOpen
                    ? "before:translate-y-1 before:rotate-45 after:-translate-y-1 after:-rotate-45"
                    : "group-hover:before:-translate-y-0.5 group-hover:after:translate-y-0.5"
                }`}
              />
            </button>
          </HeaderCell>
        </div>
      </div>

      {isMenuOpen && (
        <NavMenu
          id="menu"
          reading={reading}
          onLeave={() => setIsMenuAsked(false)}
        />
      )}
    </header>
  );
}

export default NavBar;
