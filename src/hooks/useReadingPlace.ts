import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import type { ReadingPlace } from "../types/readingPlace.ts";

// Which of the articles in a list is being read. The index makes a new render, and the exact place
// is there for what follows it frame by frame.
export function useReadingPlace(list: RefObject<HTMLElement | null>) {
  const [reading, setReading] = useState(-1);
  const place = useRef<ReadingPlace>({ index: -1, share: 0 });

  useEffect(() => {
    let request = 0;

    const read = () => {
      const line = window.innerHeight * 0.42;
      const boxes = [...list.current!.querySelectorAll("article")].map(
        (article) => article.getBoundingClientRect(),
      );
      const index = boxes.findLastIndex((box) => box.top <= line);
      const box = boxes[index];

      request = 0;
      place.current = {
        index,
        share: box
          ? Math.min(
              (line - box.top) /
                ((boxes[index + 1]?.top ?? box.bottom) - box.top),
              1,
            )
          : 0,
      };
      setReading(index);
    };

    const queue = () => {
      request ||= requestAnimationFrame(read);
    };

    read();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);

    return () => {
      cancelAnimationFrame(request);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [list]);

  return { reading, place };
}
