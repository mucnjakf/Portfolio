const Key = "place";
// Milliseconds. Nobody has started to read by then.
const Soon = 1500;

// Where the visitor was before a reload. The browser may keep nothing, and asking then throws.
function getSaved() {
  try {
    return sessionStorage.getItem(Key);
  } catch {
    return null;
  }
}

function save() {
  try {
    sessionStorage.setItem(Key, `${window.scrollY}`);
  } catch {
    // The page then opens at its top, or at the section in the address
  }
}

// To where the visitor was, after a reload, or to the section in the address
function go() {
  const [arrival] = performance.getEntriesByType(
    "navigation",
  ) as PerformanceNavigationTiming[];
  const place = getSaved();
  const section = window.location.hash.slice(1);

  if (arrival?.type !== "navigate" && place) {
    window.scrollTo({ top: Number(place), behavior: "instant" });
  } else if (section) {
    document.getElementById(section)?.scrollIntoView({ behavior: "instant" });
  }
}

// The browser looks for the place to show before React has drawn the page, so it can't find it.
// This does it once more when everything is there.
export const PlaceService = {
  find: () => {
    const start = performance.now();

    go();
    // The texts above it may need other room in the page's own font
    document.fonts.ready.then(() => {
      if (performance.now() - start < Soon) {
        go();
      }
    });
  },

  // Remembers the place when the visitor leaves
  keep: () => {
    window.addEventListener("pagehide", save);

    return () => window.removeEventListener("pagehide", save);
  },
};
