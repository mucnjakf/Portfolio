import { useRef } from "react";
import type { CSSProperties } from "react";
import ModernizationDrawing from "./ModernizationDrawing.tsx";
import ProductDrawing from "./ProductDrawing.tsx";
import SoftwareDrawing from "./SoftwareDrawing.tsx";
import StrategyDrawing from "./StrategyDrawing.tsx";
import { useSize } from "../../hooks/useSize.ts";
import { useSweep } from "../../hooks/useSweep.ts";

const DrawingMap = {
  product: ProductDrawing,
  software: SoftwareDrawing,
  modernization: ModernizationDrawing,
  strategy: StrategyDrawing,
};

// A line sweeps over a service's drawing and leaves the finished system behind it. From then on
// the system works.
function ServiceStage({
  id,
  delay,
}: {
  id: keyof typeof DrawingMap;
  delay: number;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const { phase, progress } = useSweep(stage, delay);
  const { width, height } = useSize(stage);
  const Picture = DrawingMap[id];

  return (
    <div
      ref={stage}
      aria-hidden="true"
      style={{ "--sweep": phase === "after" ? 1 : 0 } as CSSProperties}
      className="relative aspect-[440/400] overflow-clip bg-raise sm:aspect-[540/400] lg:aspect-[440/400] xl:aspect-[540/400] min-[100rem]:aspect-[640/400]"
    >
      <Picture
        stage={stage}
        phase={phase}
        progress={progress}
        shown={Math.min((400 * width) / (height || 1), 640)}
      />
      <span
        className={`absolute inset-y-0 left-[calc(var(--sweep)*100%)] border-l border-ink transition-opacity duration-300 ${phase === "on" ? "" : "opacity-0"}`}
      />
    </div>
  );
}

export default ServiceStage;
