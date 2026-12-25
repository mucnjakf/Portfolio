import { useLayoutEffect, useRef, useState } from "react";
import { useSize } from "../../hooks/useSize.ts";
import { DataService } from "../../services/dataService.tsx";

// The mark lies on the header's line, under the section being read. It follows the pointer.
function NavLinks({
  reading,
  className = "",
}: {
  reading: string;
  className?: string;
}) {
  const nav = useRef<HTMLElement>(null);
  const { width } = useSize(nav);
  const [pointed, setPointed] = useState("");
  const [mark, setMark] = useState({ left: 0, width: 0 });
  const target = pointed || reading;

  useLayoutEffect(() => {
    const link = nav.current!.querySelector<HTMLElement>(`[href="#${target}"]`);

    if (link) {
      setMark({ left: link.offsetLeft, width: link.offsetWidth });
    }
  }, [target, width]);

  return (
    <nav
      ref={nav}
      aria-label="Sections"
      onPointerLeave={() => setPointed("")}
      onBlur={() => setPointed("")}
      className={className}
    >
      <ul className="flex h-full px-[clamp(4px,1.1vw,18px)]">
        {DataService.getSections().map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              aria-current={reading === section.id ? "true" : undefined}
              onPointerEnter={(event) =>
                event.pointerType !== "touch" && setPointed(section.id)
              }
              onFocus={() => setPointed(section.id)}
              className="flex h-full items-center px-[clamp(8px,1vw,15px)] text-sm font-medium whitespace-nowrap text-graphite transition-colors hover:text-ink focus-visible:-outline-offset-6 aria-[current]:text-ink"
            >
              {section.name}
            </a>
          </li>
        ))}
      </ul>

      <span
        aria-hidden="true"
        style={{
          transform: `translateX(${mark.left}px) scaleX(${mark.width / 100})`,
        }}
        className={`absolute -bottom-hair left-0 z-1 h-0.5 w-[100px] origin-left bg-ink transition-[transform,opacity] duration-240 ease-frame ${
          target ? "" : "opacity-0"
        }`}
      />
    </nav>
  );
}

export default NavLinks;
