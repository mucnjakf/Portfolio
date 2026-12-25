import type { ReactNode } from "react";
import Screen from "./Screen.tsx";

// Devices are drawn flat, like everything else on the page. Their measures are parts of their
// width. "bare" is for something that fits any size by itself, instead of a drawn 390x844.
function Phone({
  isBare = false,
  children,
}: {
  isBare?: boolean;
  children: ReactNode;
}) {
  const className = "absolute inset-[4.01cqw] rounded-[12.03cqw]";

  return (
    <div
      className={`@container relative w-full ${isBare ? "aspect-[424/854]" : "aspect-[424/878]"}`}
    >
      <div className="absolute inset-0 rounded-[16.04cqw] border border-edge bg-device" />
      <div className="absolute inset-[2.12cqw] rounded-[13.92cqw] bg-bezel" />
      {isBare ? (
        <div className={`overflow-clip bg-bezel ${className}`}>{children}</div>
      ) : (
        <Screen width={390} height={844} className={className}>
          {children}
        </Screen>
      )}
    </div>
  );
}

export default Phone;
