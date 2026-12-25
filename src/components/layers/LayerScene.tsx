import { useRef, useState } from "react";
import type { PointerEvent, ReactNode } from "react";
import type { LayerLayout } from "../../types/layerLayout.ts";

const Tilt = { x: 54, z: -42 };

function limit(value: number, most: number) {
  return Math.min(Math.max(value, -most), most);
}

function getLayer(event: PointerEvent) {
  const plate = (event.target as Element).closest<HTMLElement>("[data-layer]");

  return Number(plate?.dataset.layer ?? -1);
}

// The four plates. They turn with a drag and ease back, and a press that doesn't move opens one:
// it turns to face the reader where it is, and the others leave.
function LayerScene({
  layout,
  isOpen,
  isUsed,
  onHover,
  onPress,
  children,
}: {
  layout: LayerLayout;
  isOpen: boolean;
  isUsed: boolean;
  onHover: (layer: number) => void;
  onPress: (layer: number) => void;
  children: ReactNode;
}) {
  const press = useRef<{ x: number; y: number; layer: number }>(null);
  const [turn, setTurn] = useState<{ x: number; z: number }>();

  const start = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button) {
      return;
    }

    press.current = {
      x: event.clientX,
      y: event.clientY,
      layer: getLayer(event),
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const move = (event: PointerEvent) => {
    if (!press.current) {
      if (event.pointerType !== "touch") {
        onHover(getLayer(event));
      }
      return;
    }

    const x = event.clientX - press.current.x;
    const y = event.clientY - press.current.y;

    if (isOpen || (!turn && Math.hypot(x, y) < 6)) {
      return;
    }

    onHover(-1);
    setTurn({ x: limit(-y * 0.16, 24), z: limit(-x * 0.22, 48) });
  };

  const end = (event: PointerEvent) => {
    const layer = press.current?.layer ?? -1;

    press.current = null;
    setTurn(undefined);

    if (event.type === "pointerup" && !turn && layer >= 0) {
      onPress(layer);
    }
  };

  return (
    <div
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={end}
      onPointerCancel={end}
      onPointerLeave={() => onHover(-1)}
      style={{ bottom: layout.foot }}
      className="absolute inset-x-0 top-0 touch-pan-y overflow-clip"
    >
      <div
        style={{
          left: isOpen ? layout.openCentre : layout.centre,
          scale: isOpen ? layout.zoom : layout.fit,
        }}
        className={`absolute top-1/2 transform-3d ${
          isUsed ? "transition-[left,scale] duration-620 ease-frame" : ""
        }`}
      >
        <div
          style={{
            transform: isOpen
              ? "none"
              : `rotateX(${Tilt.x + (turn?.x ?? 0)}deg) rotateZ(${Tilt.z + (turn?.z ?? 0)}deg)`,
          }}
          className={`transform-3d ${turn ? "" : "transition-transform duration-620 ease-frame"}`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export default LayerScene;
