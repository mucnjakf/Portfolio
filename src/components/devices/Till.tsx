import type { ReactNode } from "react";
import Tablet from "./Tablet.tsx";

// The register: a tablet on a stand
function Till({ children }: { children: ReactNode }) {
  return (
    <div className="@container relative w-full pb-[13%]">
      <svg
        viewBox="0 0 100 20"
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-full overflow-visible fill-device stroke-edge"
      >
        <path
          d="M42.4 0H57.6L60.5 18H39.5Z"
          vectorEffect="non-scaling-stroke"
        />
        <path d="M29 20V18H71V20Z" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="relative">
        <Tablet>{children}</Tablet>
      </div>
    </div>
  );
}

export default Till;
