import type { RefObject } from "react";
import { useMediaQuery } from "./useMediaQuery.ts";
import { useSize } from "./useSize.ts";
import type { LayerLayout } from "../types/layerLayout.ts";

// Plates of 600x375, tilted and 130 apart: the left corner of a plate then lies 348 to the left of
// the scene's centre and 36 under it, and every layer looks 105 lower than the one above it
export const PlateWidth = 600;
export const PlateHeight = 375;
export const Gap = 130;
export const CornerX = 348;
const CornerY = 36;
const Drop = 105.2;
const SceneWidth = 697;
const SceneHeight = 726;

export function useLayerLayout(
  stack: RefObject<HTMLElement | null>,
): LayerLayout {
  const size = useSize(stack);
  const isWide = useMediaQuery("(min-width: 60rem)");
  const isWider = useMediaQuery("(min-width: 77.5rem)");

  // The page's own padding, --spacing-pad
  const pad = Math.min(Math.max(window.innerWidth * 0.0225, 18), 36);
  const side = isWide ? pad / 2 : pad;
  const names = isWide ? 146 : 0;
  const labels = isWider ? 232 : isWide ? 196 : 0;
  const height = isWide ? size.height : Math.min(size.width * 0.96, 620);

  const fit = Math.max(
    0,
    Math.min(
      (size.width - labels - 28) / SceneWidth,
      (height - 44) / SceneHeight,
    ),
  );
  const zoom = Math.max(
    0,
    Math.min(
      (size.width - names - 2 * side) / PlateWidth,
      (height - (isWide ? 152 : 44)) / PlateHeight,
    ),
  );

  return {
    isWide,
    isCompact: isWide && size.width <= 556,
    height,
    foot: isWide ? 0 : 64,
    side,
    names,
    fit,
    zoom,
    centre: isWide ? size.width - side - fit * CornerX : size.width / 2,
    openCentre: (size.width + names) / 2,
    lines: [0, 1, 2, 3].map(
      (index) => height / 2 + fit * (CornerY + (index - 1.5) * Drop),
    ),
    drop: fit * Drop,
  };
}
