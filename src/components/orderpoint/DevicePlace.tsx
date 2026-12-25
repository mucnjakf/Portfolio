import type { ReactNode } from "react";

// A device on the stage. Its place and size are parts of the stage's own.
function DevicePlace({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  return (
    <div className={`absolute -translate-x-1/2 ${className}`}>{children}</div>
  );
}

export default DevicePlace;
