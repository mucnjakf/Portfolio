import { useEffect, useRef, useState } from "react";
import ThemeSwatch from "./ThemeSwatch.tsx";
import Phone from "../devices/Phone.tsx";
import { useTheme } from "../../hooks/useTheme.ts";
import { DataService } from "../../services/dataService.tsx";

const Themes = DataService.getAppThemes();
const Hovers = new CSSStyleSheet();

// The app was made for fingers. Here its buttons answer a pointer too.
Hovers.replaceSync(`@media (hover: hover) {
  button { position: relative }
  button::after { content: ""; position: absolute; inset: 0; border-radius: inherit; background: currentColor; opacity: 0; transition: opacity 140ms linear; pointer-events: none }
  button:hover::after { opacity: 0.12 }
  button:active::after { opacity: 0.24 }
}`);

// Three phones with the same app. The one in the middle works, and any of its themes can be put on.
function AppModel({ name }: { name: string }) {
  const app = useRef<HTMLElement>(null);
  const theme = useTheme();
  const [worn, setWorn] = useState({ id: "", over: theme });
  // It follows the page's theme until somebody picks one, and again when the page's changes
  const skin =
    worn.id && worn.over === theme
      ? worn.id
      : theme === "dark"
        ? "default"
        : "paper";

  useEffect(() => {
    customElements.whenDefined("live-phone").then(() => {
      const root = app.current?.shadowRoot;

      if (root && !root.adoptedStyleSheets.includes(Hovers)) {
        root.adoptedStyleSheets = [...root.adoptedStyleSheets, Hovers];
      }
    });
  }, []);

  const beside = (view: string, className: string) => (
    <div
      inert
      aria-hidden="true"
      className={`absolute top-1/2 w-[clamp(160px,46vw,200px)] -translate-y-1/2 opacity-55 lg:w-[clamp(150px,15vw,218px)] ${className}`}
    >
      <Phone isBare>
        <live-phone
          still
          view={view}
          theme={skin}
          className="block size-full"
        />
      </Phone>
    </div>
  );

  return (
    <div className="grid w-full justify-items-center gap-[clamp(18px,2vw,28px)]">
      <div className="relative grid w-full place-items-center">
        {beside("workout", "right-[calc(50%+74px)] lg:right-[calc(50%+100px)]")}
        <div className="relative z-1 w-[clamp(200px,58vw,244px)] lg:w-[clamp(190px,17.5vw,262px)]">
          <Phone isBare>
            <live-phone
              ref={app}
              role="group"
              aria-label={`Working model of the ${name} app`}
              theme={skin}
              onthemechange={(event) =>
                setWorn({ id: event.detail, over: theme })
              }
              className="block size-full"
            />
          </Phone>
        </div>
        {beside("exercises", "left-[calc(50%+74px)] lg:left-[calc(50%+100px)]")}
      </div>

      <div
        role="group"
        aria-label="Theme of the app"
        className="grid grid-cols-[repeat(4,48px)] min-[26rem]:grid-cols-[repeat(8,44px)]"
      >
        {Themes.map((item) => (
          <ThemeSwatch
            key={item.id}
            theme={item}
            isWorn={item.id === skin}
            onPick={() => setWorn({ id: item.id, over: theme })}
          />
        ))}
      </div>
    </div>
  );
}

export default AppModel;
