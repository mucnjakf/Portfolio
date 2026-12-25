import type { Theme } from "../types/theme.ts";

const Papers: Record<Theme, string> = { light: "#f5f4f1", dark: "#111110" };
const Listeners = new Set<() => void>();

// index.html resolves the initial theme (saved choice or system preference)
export const ThemeService = {
  get: (): Theme => {
    return document.documentElement.classList.contains("dark")
      ? "dark"
      : "light";
  },

  // Only an explicit toggle is saved, so visitors keep following their system theme until they choose one
  toggle: () => {
    const theme = ThemeService.get() === "dark" ? "light" : "dark";

    document.documentElement.classList.toggle("dark", theme === "dark");
    document
      .querySelectorAll('meta[name="theme-color"]')
      .forEach((meta) => meta.setAttribute("content", Papers[theme]));
    Listeners.forEach((listener) => listener());
    // At the end, because it throws where the browser may keep nothing
    localStorage.setItem("theme", theme);
  },

  subscribe: (listener: () => void) => {
    Listeners.add(listener);

    return () => {
      Listeners.delete(listener);
    };
  },
};
