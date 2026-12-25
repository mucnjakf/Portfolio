import type { Theme } from "../types/theme.ts";

const Folder = "../assets/projects/orderpoint/screens";
const Screens = import.meta.glob<string>(
  "../assets/projects/orderpoint/screens/*.webp",
  { eager: true, import: "default" },
);

export const ScreenService = {
  // A screenshot of OrderPoint in one of the two themes
  get: (name: string, theme: Theme) => {
    return Screens[`${Folder}/${name}-${theme}.webp`];
  },
};
