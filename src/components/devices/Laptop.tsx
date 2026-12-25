import type { ReactNode } from "react";
import Screen from "./Screen.tsx";

// "bare" is for something that fits any size by itself, instead of a drawn 1280x800
function Laptop({
  isBare = false,
  children,
}: {
  isBare?: boolean;
  children: ReactNode;
}) {
  const className =
    "absolute inset-x-[1.2cqw] top-[1.2cqw] aspect-[1280/800] rounded-t-[0.4cqw] overflow-clip bg-bezel";

  return (
    <div className="@container w-full">
      <div className="relative mx-auto aspect-[1312/858] w-[82cqw] rounded-t-[1.4cqw] border border-edge bg-device">
        {isBare ? (
          <div className={className}>{children}</div>
        ) : (
          <Screen width={1280} height={800} className={className}>
            {children}
          </Screen>
        )}
      </div>
      <div className="relative h-[1.7cqw] w-full rounded-t-[0.3cqw] rounded-b-[1.4cqw] border border-edge bg-device">
        <div className="absolute top-0 left-1/2 h-[0.65cqw] w-[13cqw] -translate-x-1/2 rounded-b-[0.4cqw] bg-edge" />
      </div>
    </div>
  );
}

export default Laptop;
