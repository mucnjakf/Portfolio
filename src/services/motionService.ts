const ReducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const Listeners = new Set<() => void>();

// The one switch for everything that moves on its own. The studio's models read data-motion too.
export const MotionService = {
  isReduced: () => {
    return ReducedQuery.matches;
  },

  isPaused: () => {
    return document.documentElement.dataset.motion === "paused";
  },

  isStill: () => {
    return MotionService.isReduced() || MotionService.isPaused();
  },

  toggle: () => {
    document.documentElement.dataset.motion = MotionService.isPaused()
      ? "running"
      : "paused";
    Listeners.forEach((listener) => listener());
  },

  subscribe: (listener: () => void) => {
    Listeners.add(listener);
    ReducedQuery.addEventListener("change", listener);

    return () => {
      Listeners.delete(listener);
      ReducedQuery.removeEventListener("change", listener);
    };
  },
};
