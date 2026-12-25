import type { ReactNode } from "react";
import Screen from "./Screen.tsx";

function Tablet({ children }: { children: ReactNode }) {
  return (
    <div className="@container relative aspect-[1344/864] w-full">
      <div className="absolute inset-0 rounded-[3.4cqw] border border-edge bg-device" />
      <div className="absolute inset-[1.88cqw] rounded-[1.85cqw] bg-bezel" />
      <Screen
        width={1280}
        height={800}
        className="absolute inset-[2.38cqw] rounded-[1.35cqw]"
      >
        {children}
      </Screen>
    </div>
  );
}

export default Tablet;
