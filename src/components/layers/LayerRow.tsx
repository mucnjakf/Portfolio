import { CornerX } from "../../hooks/useLayerLayout.ts";
import type { LayerLayout } from "../../types/layerLayout.ts";

// The name of a layer on the line that leads to its plate, and what the layer does right now. On
// phones there is no room for it, so the button lies unseen over the plate, for the keyboard and
// screen readers.
function LayerRow({
  index,
  name,
  report,
  layout,
  open,
  isLit,
  isUsed,
  isShut,
  onHover,
  onPress,
}: {
  index: number;
  name: string;
  report: string;
  layout: LayerLayout;
  open: number;
  isLit: boolean;
  isUsed: boolean;
  isShut: boolean;
  onHover: (layer: number) => void;
  onPress: (layer: number) => void;
}) {
  const isOpen = open >= 0;
  const { fit, zoom, centre, openCentre, names } = layout;

  const button = (className: string, isNamed: boolean) => (
    <button
      type="button"
      data-layer-button={index}
      aria-pressed={index === open}
      onClick={() => onPress(index)}
      onPointerEnter={() => onHover(index)}
      onPointerLeave={() => onHover(-1)}
      onFocus={(event) =>
        event.target.matches(":focus-visible") && onHover(index)
      }
      onBlur={() => onHover(-1)}
      className={className}
    >
      <span className={isNamed ? "" : "sr-only"}>{name}</span>
    </button>
  );

  if (!layout.isWide) {
    return (
      <li
        style={
          isOpen
            ? { inset: 0 }
            : {
                top: layout.lines[index] - layout.drop / 2,
                left: centre - fit * CornerX,
                width: fit * 2 * CornerX,
                height: layout.drop,
              }
        }
        className="absolute"
      >
        {button("size-full focus-visible:-outline-offset-5", false)}
      </li>
    );
  }

  const width = !isOpen
    ? centre - fit * CornerX
    : index === open
      ? openCentre - zoom * 300
      : names;
  // While the splash plays the lines lie nearly on top of each other, like the plates
  const fold = isShut ? -0.91 * (index - 1.5) * layout.drop : 0;

  return (
    <li
      style={{ top: layout.lines[index], width, translate: `0 ${fold}px` }}
      className={`absolute left-0 border-t transition-[border-color,translate,width] ${
        isUsed ? "duration-[140ms,0s,620ms]" : "duration-[140ms,1100ms,0s]"
      } ease-frame ${isLit ? "border-ink" : isOpen ? "border-rule" : "border-edge"}`}
    >
      {button(
        `pointer-events-auto absolute -bottom-[26px] left-0 flex min-h-15 w-full items-end pr-2 pb-[33px] pl-[31px] text-left text-sm leading-[1.2] font-medium tracking-snug transition-[opacity,color] focus-visible:-outline-offset-5 ${
          isShut ? "opacity-0" : "delay-[380ms,0ms] duration-[260ms,140ms]"
        } ${isLit ? "text-ink" : "text-soft"} ${isOpen ? "max-w-[146px]" : ""}`,
        true,
      )}

      {!layout.isCompact && (
        <span
          aria-hidden="true"
          className={`absolute top-[7px] left-[31px] text-xs whitespace-nowrap text-graphite transition-opacity ${
            isShut || isOpen ? "opacity-0" : "delay-380 duration-260"
          }`}
        >
          {report}
        </span>
      )}
    </li>
  );
}

export default LayerRow;
