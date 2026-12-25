import type { SplashStage } from "../types/splashStage.ts";
import { MotionService } from "./motionService.ts";

// Milliseconds: how much of the first line can run before the page is there, the writing, the opening
const FirstLine = 380;
const Play = 1920;
const Out = 1000;

const Listeners = new Set<() => void>();
let timer = 0;

function set(stage: SplashStage) {
  document.documentElement.dataset.splash = stage;
  Listeners.forEach((listener) => listener());
}

// Where everything goes when the page opens: the logo to where the hero's lines meet, or to the
// header if that is out of sight. A link to a section opens the page further down.
function measure(splash: HTMLElement) {
  const home = document.getElementById("home-logo")!.getBoundingClientRect();
  const line = document.querySelector("header")!.getBoundingClientRect().bottom;
  const knot = document.getElementById("hero-logo")!.getBoundingClientRect();
  const hero = document.getElementById("hero")!.getBoundingClientRect();
  const mark = splash.querySelector(".mark")!.getBoundingClientRect();
  const to = knot.top > line && knot.bottom < window.innerHeight ? knot : home;
  const bottom = hero.bottom > line ? hero.bottom : window.innerHeight;

  const places = {
    "--x": `${mark.left + mark.width / 2}px`,
    "--y": `${mark.top + mark.height / 2}px`,
    "--line": `${mark.top + mark.height * 0.78125}px`,
    "--logo-x": `${to.left + to.width / 2}px`,
    "--logo-y": `${to.top + to.height / 2}px`,
    "--logo-size": `${to.width / mark.width}`,
    "--top": `${line}px`,
    "--bottom": `${Math.min(bottom, window.innerHeight)}px`,
  };

  Object.entries(places).forEach(([name, value]) =>
    splash.style.setProperty(name, value),
  );
}

// The splash is in index.html and starts by itself. This writes the logo and opens the page.
export const SplashService = {
  get: () => {
    return document.documentElement.dataset.splash as SplashStage;
  },

  play: () => {
    const splash = document.getElementById("splash");

    if (!splash || MotionService.isReduced()) {
      set("done");
      return;
    }

    const root = document.documentElement;
    const shown = Number(root.dataset.shown ?? performance.now());
    const early = Math.min(performance.now() - shown, FirstLine);

    const leave = () => {
      if (SplashService.get() !== "play") {
        return;
      }

      clearTimeout(timer);
      measure(splash);
      set("out");
      timer = window.setTimeout(() => set("done"), Out);
    };

    root.style.setProperty("--early", `${Math.round(early)}ms`);
    set("play");
    clearTimeout(timer);
    timer = window.setTimeout(leave, Play - early);

    // Any press or key goes straight to the page
    window.addEventListener("pointerdown", leave, { once: true });
    window.addEventListener("keydown", leave, { once: true });
  },

  subscribe: (listener: () => void) => {
    Listeners.add(listener);

    return () => {
      Listeners.delete(listener);
    };
  },
};
