import type { ReactNode } from "react";
import AppLogo from "./AppLogo.tsx";

function AppHeader({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="flex h-full items-center gap-2.5 border-b border-app-line bg-app-card px-6 text-[17px] leading-[1.05]">
      <AppLogo />
      <span>
        OrderPoint
        <small className="block text-[12.5px]">{name}</small>
      </span>
      {children}
    </div>
  );
}

export default AppHeader;
