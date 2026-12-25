import { useSyncExternalStore } from "react";
import { ThemeService } from "../services/themeService.ts";

export function useTheme() {
  return useSyncExternalStore(ThemeService.subscribe, ThemeService.get);
}
