import { useEffect, useRef, useState } from "react";
import type { ElementType, KeyboardEvent } from "react";
import {
  LuArrowRight,
  LuArrowUpRight,
  LuChevronDown,
  LuChevronUp,
  LuCopy,
  LuPause,
  LuPlay,
  LuSearch,
  LuSunMoon,
  LuX,
} from "react-icons/lu";
import LineIcon from "../display/LineIcon.tsx";
import SearchHit from "./SearchHit.tsx";
import { useCopy } from "../../hooks/useCopy.ts";
import { useMotion } from "../../hooks/useMotion.ts";
import { useScrollLock } from "../../hooks/useScrollLock.ts";
import { useTheme } from "../../hooks/useTheme.ts";
import { DataService } from "../../services/dataService.tsx";
import { MotionService } from "../../services/motionService.ts";
import { SearchService } from "../../services/searchService.ts";
import { ThemeService } from "../../services/themeService.ts";
import type { SearchEntry } from "../../types/searchEntry.ts";

const Key =
  "inline-grid h-6 min-w-6 place-items-center border border-rule px-1.5";

function SearchDialog({
  onSkill,
  onClose,
}: {
  onSkill: (skill: string) => void;
  onClose: () => void;
}) {
  const { resume, socialLinks } = DataService.getProfile();
  const theme = useTheme();
  const { reduced, paused } = useMotion();
  const { isCopied, copy } = useCopy(socialLinks.email);
  const dialog = useRef<HTMLDialogElement>(null);
  const roll = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [chosen, setChosen] = useState(0);

  const actions: (SearchEntry & { icon: ElementType })[] = [
    {
      name: isCopied ? "Copied" : "Copy my email",
      place: "Action",
      action: "copy",
      icon: LuCopy,
      words: "mail contact address",
    },
    {
      name: "Start a project",
      place: "Action",
      href: DataService.getStudio().contactUrl,
      icon: LuArrowUpRight,
      words: "hire contact work",
    },
    {
      name: "Open my resume",
      place: "Action",
      href: resume,
      icon: LuArrowUpRight,
      words: "cv pdf download",
    },
    {
      name: `Switch to the ${theme === "dark" ? "light" : "dark"} theme`,
      place: "Action",
      action: "theme",
      icon: LuSunMoon,
      words: "mode colours",
    },
  ];

  if (!reduced) {
    actions.push({
      name: paused ? "Play motion" : "Pause motion",
      place: "Action",
      action: "motion",
      icon: paused ? LuPlay : LuPause,
      words: "stop animation pause play",
    });
  }

  const isAsked = query.trim() !== "";
  const pages = SearchService.getPages();
  const hits = isAsked
    ? SearchService.find(query, actions)
    : [...pages, ...actions];

  useScrollLock(true);

  useEffect(() => {
    dialog.current!.showModal();
  }, []);

  const choose = (index: number) => {
    setChosen(index);
    document
      .getElementById(`hit-${index}`)
      ?.scrollIntoView({ block: "nearest" });
  };

  const press = (event: KeyboardEvent) => {
    if (event.nativeEvent.isComposing || !hits.length) {
      return;
    }

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      choose(
        (chosen + (event.key === "ArrowDown" ? 1 : -1) + hits.length) %
          hits.length,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      document.getElementById(`hit-${chosen}`)?.click();
    }
  };

  // Actions leave the search open, everything else is somewhere to go
  const run = (entry: SearchEntry) => {
    if (entry.action === "copy") {
      copy();
    } else if (entry.action === "theme") {
      ThemeService.toggle();
    } else if (entry.action === "motion") {
      MotionService.toggle();
    } else {
      if (entry.skill) {
        onSkill(entry.skill);
      }
      dialog.current!.close();
    }
  };

  const renderHit = (entry: SearchEntry, index: number) => {
    const quote = isAsked ? SearchService.quote(entry, query) : null;
    const action = actions.find((other) => other.name === entry.name);

    return (
      <SearchHit
        key={`${entry.place} ${entry.name}`}
        id={`hit-${index}`}
        href={entry.href}
        isChosen={index === chosen}
        onPoint={() => setChosen(index)}
        onClick={() => run(entry)}
      >
        <span className="text-base leading-[1.35] font-medium tracking-snug">
          {entry.name}
        </span>

        {quote ? (
          <span className="text-xs text-graphite">{entry.place}</span>
        ) : (
          <LineIcon
            icon={action?.icon ?? LuArrowRight}
            size={20}
            className="text-graphite group-aria-selected:text-ink"
          />
        )}

        {quote?.before && (
          <span className="col-span-full truncate text-sm leading-[1.45] text-soft">
            {quote.before}
            <mark className="bg-transparent font-medium text-ink">
              {quote.match}
            </mark>
            {quote.after}
          </span>
        )}
      </SearchHit>
    );
  };

  return (
    <dialog
      ref={dialog}
      aria-label="Search"
      onClose={onClose}
      onClick={(event) =>
        event.target === dialog.current && dialog.current.close()
      }
      className="m-0 h-dvh max-h-none w-full max-w-none bg-paper pt-[env(safe-area-inset-top)] text-ink transition-[opacity,translate] duration-240 ease-frame backdrop:bg-paper/78 sm:mx-auto sm:mt-[min(13dvh,128px)] sm:h-fit sm:w-[min(600px,calc(100%-2*var(--spacing-margin)-24px))] sm:overflow-visible sm:pt-0 sm:[--color-rule:var(--color-edge)] starting:translate-y-2 starting:opacity-0"
    >
      <div className="mx-margin cells h-full grid-rows-[auto_minmax(0,1fr)] sm:mx-0 sm:max-h-[min(74dvh,640px)] sm:grid-rows-[auto_minmax(0,1fr)_auto]">
        <div className="cell flex h-header items-center gap-3.5 pl-pad text-graphite">
          <LineIcon icon={LuSearch} size={20} />
          <input
            type="text"
            role="combobox"
            aria-label="Search"
            aria-expanded="true"
            aria-autocomplete="list"
            aria-controls="hits"
            aria-activedescendant={hits.length ? `hit-${chosen}` : undefined}
            placeholder="Projects, skills, companies"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="go"
            autoFocus
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setChosen(0);
              roll.current!.scrollTo(0, 0);
            }}
            onKeyDown={press}
            className="h-full min-w-0 flex-1 text-[18px] tracking-snug text-ink outline-none placeholder:text-graphite"
          />
          <button
            type="button"
            onClick={() => dialog.current!.close()}
            aria-label="Close the search"
            className="grid h-full w-header place-items-center text-soft transition-colors hover:bg-hover hover:text-ink focus-visible:-outline-offset-8 active:bg-press"
          >
            <LineIcon icon={LuX} />
          </button>
        </div>

        <div className="cell grid min-h-0">
          {/* Pressing a row leaves the focus in the field, so the keys keep working after an action */}
          <div
            ref={roll}
            onMouseDown={(event) => event.preventDefault()}
            className="min-h-0 overflow-y-auto overscroll-contain pb-3.5 max-sm:pointer-coarse:pb-[45dvh]"
          >
            <div id="hits" role="listbox" aria-label="Search">
              {isAsked ? (
                hits.map(renderHit)
              ) : (
                <>
                  <div role="group" aria-labelledby="hits-sections">
                    <p
                      id="hits-sections"
                      role="presentation"
                      className="px-pad pt-5 pb-1.5 text-xs text-graphite"
                    >
                      Sections
                    </p>
                    {pages.map(renderHit)}
                  </div>

                  <div role="group" aria-labelledby="hits-actions">
                    <p
                      id="hits-actions"
                      role="presentation"
                      className="px-pad pt-5 pb-1.5 text-xs text-graphite"
                    >
                      Actions
                    </p>
                    {actions.map((action, index) =>
                      renderHit(action, pages.length + index),
                    )}
                  </div>
                </>
              )}
            </div>

            {!hits.length && (
              <p className="px-pad py-[26px] text-soft">
                Nothing here matches that. Ask me:{" "}
                <a
                  href={`mailto:${socialLinks.email}`}
                  className="font-medium text-ink underline decoration-edge underline-offset-4 transition-colors hover:decoration-ink"
                >
                  {socialLinks.email}
                </a>
              </p>
            )}
          </div>
        </div>

        <div
          aria-hidden="true"
          className="cell hidden flex-wrap gap-x-6 gap-y-1.5 px-pad py-3 text-2xs text-graphite sm:pointer-fine:flex"
        >
          <span className="inline-flex items-center gap-1.5">
            <kbd className={Key}>
              <LineIcon icon={LuChevronUp} size={14} />
            </kbd>
            <kbd className={Key}>
              <LineIcon icon={LuChevronDown} size={14} />
            </kbd>
            Move
          </span>
          <span className="inline-flex items-center gap-1.5">
            <kbd className={`${Key} font-sans`}>Enter</kbd>Open
          </span>
          <span className="inline-flex items-center gap-1.5">
            <kbd className={`${Key} font-sans`}>Esc</kbd>Close
          </span>
        </div>
      </div>

      <p role="status" className="sr-only">
        {isCopied ? "Copied" : isAsked ? `${hits.length} found` : ""}
      </p>
    </dialog>
  );
}

export default SearchDialog;
