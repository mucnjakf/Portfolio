import { useLayoutEffect, useState } from "react";
import type { RefObject } from "react";

// The inner size of an element, known before the first paint
export function useSize(target: RefObject<HTMLElement | null>) {
  const [size, setSize] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    const element = target.current!;
    const measure = () => {
      const { clientWidth: width, clientHeight: height } = element;

      setSize((last) =>
        last.width === width && last.height === height
          ? last
          : { width, height },
      );
    };
    const observer = new ResizeObserver(measure);

    measure();
    observer.observe(element);

    return () => observer.disconnect();
  }, [target]);

  return size;
}
