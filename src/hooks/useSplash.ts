import { useSyncExternalStore } from "react";
import { SplashService } from "../services/splashService.ts";

export function useSplash() {
  return useSyncExternalStore(SplashService.subscribe, SplashService.get);
}
