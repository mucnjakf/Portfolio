import type { ReactNode } from "react";

function AppCard({
  className = "",
  children,
}: {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={`rounded-[10px] border border-app-line bg-app-card ${className}`}
    >
      {children}
    </div>
  );
}

export default AppCard;
