import { useEffect, useState } from "react";

// The last of the sections whose top has passed two fifths of the window, "" above the first one
export function useReading(ids: string[]) {
  const [reading, setReading] = useState("");
  const list = ids.join(" ");

  useEffect(() => {
    let request = 0;

    const update = () => {
      const passed = list
        .split(" ")
        .filter(
          (id) =>
            (document.getElementById(id)?.getBoundingClientRect().top ??
              Infinity) <=
            window.innerHeight * 0.4,
        );

      request = 0;
      setReading(passed.at(-1) ?? "");
    };

    const queue = () => {
      request ||= requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);

    return () => {
      cancelAnimationFrame(request);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [list]);

  return reading;
}
