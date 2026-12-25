import { useEffect } from "react";

// Keeps the page still under an open menu or dialog
export function useScrollLock(isLocked: boolean) {
  useEffect(() => {
    if (!isLocked) {
      return;
    }

    document.documentElement.dataset.locked = "";

    return () => {
      delete document.documentElement.dataset.locked;
    };
  }, [isLocked]);
}
