import { LuArrowUpRight, LuChevronUp, LuPause, LuPlay } from "react-icons/lu";
import LineIcon from "../display/LineIcon.tsx";
import PageLink from "./PageLink.tsx";
import { useMotion } from "../../hooks/useMotion.ts";
import { DataService } from "../../services/dataService.tsx";
import { MotionService } from "../../services/motionService.ts";

const Item =
  "group flex h-full min-h-16 w-full items-center justify-between gap-3.5 px-pad py-3 text-left text-sm";

function Footer() {
  const { name, url } = DataService.getStudio();
  const { reduced, paused } = useMotion();
  const Icon = paused ? LuPlay : LuPause;

  return (
    <footer className="sheet mt-hair mb-margin">
      <div className="band">
        <div
          className={`cells sm:grid-cols-2 ${reduced ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}
        >
          <div className="cell">
            <p className={`${Item} text-graphite`}>
              © {new Date().getFullYear()} {DataService.getProfile().fullName}
            </p>
          </div>

          <div className="cell">
            <PageLink
              href={url}
              aria-label={`${name}, the studio`}
              className={`act ${Item}`}
            >
              {/* The studio's own signature: its name and its square */}
              <span className="inline-flex items-baseline gap-[0.1em] font-semibold tracking-snug uppercase after:size-[0.27em] after:bg-current">
                {name}
              </span>
              <LineIcon icon={LuArrowUpRight} move="out" />
            </PageLink>
          </div>

          {!reduced && (
            <div className="cell">
              <button
                type="button"
                onClick={MotionService.toggle}
                className={`act ${Item} font-medium`}
              >
                {paused ? "Play motion" : "Pause motion"}
                <Icon
                  size={16}
                  strokeWidth={0}
                  aria-hidden="true"
                  className="flex-none fill-current"
                />
              </button>
            </div>
          )}

          <div className="cell">
            <a href="#top" className={`act ${Item} font-medium`}>
              To the top
              <LineIcon icon={LuChevronUp} move="up" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
