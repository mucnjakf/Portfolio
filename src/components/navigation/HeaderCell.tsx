import type { ReactNode } from "react";

// The top of the window is not a line of the frame, so the header's cells draw only their sides
function HeaderCell({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative min-w-0 before:pointer-events-none before:absolute before:-inset-x-hair before:inset-y-0 before:border-x before:border-rule ${className}`}
    >
      {children}
    </div>
  );
}

export default HeaderCell;
