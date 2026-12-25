import { useCallback, useState } from "react";
import type { RefObject } from "react";
import { flushSync } from "react-dom";

// The parts of a list, one of them open at a time, or none
export function useFold(list: RefObject<HTMLElement | null>, first = 0) {
  const [open, setOpen] = useState(first);

  const fold = useCallback(
    (index: number, isOpen: boolean) => {
      flushSync(() => setOpen(isOpen ? index : -1));
      // What closed above may have taken the pressed heading with it
      list.current!.children[index].scrollIntoView({
        block: "nearest",
        behavior: "instant",
      });
    },
    [list],
  );

  return { open, fold };
}
