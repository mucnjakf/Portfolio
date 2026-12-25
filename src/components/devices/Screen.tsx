import { useRef } from "react";
import type { CSSProperties, ReactNode } from "react";
import { useSize } from "../../hooks/useSize.ts";

// Something of a fixed size, drawn as large as the room it gets. Its thin lines stay one line of
// the window's own screen, however small it is drawn.
function Screen({
  width,
  height,
  className = "",
  children,
}: {
  width: number;
  height: number;
  className?: string;
  children: ReactNode;
}) {
  const screen = useRef<HTMLDivElement>(null);
  const scale = useSize(screen).width / width;

  return (
    <div
      ref={screen}
      style={{ "--line": "var(--hair)" } as CSSProperties}
      className={`overflow-hidden contain-strict ${className}`}
    >
      <div
        style={
          {
            width,
            height,
            scale,
            "--hair": `calc(var(--line) / ${scale || 1})`,
          } as CSSProperties
        }
        className="absolute top-0 left-0 origin-top-left"
      >
        {children}
      </div>
    </div>
  );
}

export default Screen;
