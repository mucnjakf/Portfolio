import { useEffect, useRef, useState } from "react";
import ArchitectureDrawing from "./ArchitectureDrawing.tsx";
import BackendDrawing from "./BackendDrawing.tsx";
import FrontendDrawing from "./FrontendDrawing.tsx";
import InfrastructureDrawing from "./InfrastructureDrawing.tsx";
import LayerPlate from "./LayerPlate.tsx";
import LayerRow from "./LayerRow.tsx";
import LayerScene from "./LayerScene.tsx";
import ButtonSecondary from "../button/ButtonSecondary.tsx";
import MotionButton from "../button/MotionButton.tsx";
import Logo from "../display/Logo.tsx";
import { useLayerLayout } from "../../hooks/useLayerLayout.ts";
import { useSplash } from "../../hooks/useSplash.ts";
import { useStory } from "../../hooks/useStory.ts";
import { DataService } from "../../services/dataService.tsx";
import { OrderStoryService } from "../../services/orderStoryService.ts";

const { layers: Layers } = DataService.getOrderStory();
const Drawings = [
  FrontendDrawing,
  BackendDrawing,
  ArchitectureDrawing,
  InfrastructureDrawing,
];
const Names = DataService.getSkills()
  .slice(0, Layers.length)
  .map((skill) => skill.category);
const Scenes = OrderStoryService.getScenes();
const Seconds = Scenes.map((scene) => scene.seconds);
// Without motion it shows an order the bar has just accepted
const Accepted = Scenes.findLastIndex(
  (scene) => scene.shown === 1 && scene.layer < 0,
);

// One order runs through the four layers of OrderPoint, over and over. Any layer opens in its place.
function LayerStack() {
  const stack = useRef<HTMLDivElement>(null);
  const layout = useLayerLayout(stack);
  const splash = useSplash();
  const isShut = splash === "" || splash === "play";
  const [asked, setAsked] = useState({ layer: -1, isWide: layout.isWide });
  const [hovered, setHovered] = useState(-1);
  const [isUsed, setIsUsed] = useState(false);
  // The phone's layout is another one, so nothing stays open on the way to it
  const open = asked.isWide === layout.isWide ? asked.layer : -1;
  const isOpen = open >= 0;

  // An opened layer keeps going through its own part of the story
  const moment = useStory(stack, Seconds, {
    first: 1.4,
    rest: Accepted,
    isReady: !isShut,
    skips: (next) => {
      const { layer } = Scenes[next];

      return isOpen && layer >= 0 && layer !== open;
    },
  });
  const scene = moment < 0 ? OrderStoryService.getStart() : Scenes[moment];

  const current = isOpen ? open : scene.layer;
  const marked = isOpen ? open : hovered >= 0 ? hovered : scene.layer;

  const toggle = (layer: number) => {
    setAsked({ layer: layer === open ? -1 : layer, isWide: layout.isWide });
    setHovered(-1);
    setIsUsed(true);
  };

  const putBack = () => {
    toggle(open);
    stack
      .current!.querySelector<HTMLElement>(`[data-layer-button="${open}"]`)
      ?.focus({ preventScroll: true });
  };

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const press = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !document.querySelector("dialog[open]")) {
        putBack();
      }
    };

    window.addEventListener("keydown", press);

    return () => window.removeEventListener("keydown", press);
  });

  // The logo is where the lines meet: at the height of the second gap, or over the first plate's
  // upper corner on phones
  const meeting = layout.isWide
    ? { top: (layout.lines[1] + layout.lines[2]) / 2, left: 0 }
    : { top: 0, left: layout.centre + layout.fit * 97 };
  const caption = !layout.isWide
    ? { left: layout.side, right: isOpen ? 152 : 88 }
    : isOpen
      ? { left: layout.names + layout.side, right: 220 }
      : { left: 31, right: 88 };
  const isCaptioned = !layout.isWide || isOpen || layout.isCompact;

  return (
    <div ref={stack} className="relative">
      <div
        style={{ minHeight: layout.isWide ? 0 : layout.height + layout.foot }}
        className="cell z-2 lg:absolute lg:inset-0"
      >
        <LayerScene
          layout={layout}
          isOpen={isOpen}
          isUsed={isUsed}
          onHover={setHovered}
          onPress={toggle}
        >
          {Drawings.map((LayerDrawing, index) => (
            <LayerPlate
              key={Names[index]}
              index={index}
              spread={isShut ? 0.09 : 1}
              isLit={index === marked}
              isHovered={index === hovered && !isOpen}
              isGone={isOpen && index !== open}
              isUsed={isUsed}
            >
              <LayerDrawing scene={scene} />
            </LayerPlate>
          ))}
        </LayerScene>

        {!layout.isWide && (
          <div
            style={{
              left: meeting.left,
              height:
                layout.height / 2 -
                (isOpen ? layout.zoom * 187.5 : layout.fit * 340),
            }}
            className="absolute top-0 border-l border-ink"
          />
        )}

        {/* One layer in words, where there is no room for all four */}
        {isCaptioned && (
          <p
            aria-hidden="true"
            style={caption}
            className="absolute bottom-[calc(var(--spacing-pad)/2)] flex h-12 flex-col justify-center text-xs leading-[1.35] text-graphite"
          >
            <b className="text-sm leading-[1.35] text-ink">
              {current < 0 ? "One order, four layers" : Names[current]}
            </b>
            {current < 0
              ? "Open one for a closer look"
              : scene.reports[current]}
          </p>
        )}

        <div
          style={{ right: layout.side }}
          className="absolute bottom-[calc(var(--spacing-pad)/2)] z-4 flex gap-2"
        >
          <MotionButton className={isOpen ? "max-lg:hidden" : ""} />
          {isOpen && (
            <ButtonSecondary
              text="Put it back"
              isPointed={hovered === open}
              onClick={putBack}
            />
          )}
        </div>
      </div>

      <span
        aria-hidden="true"
        style={meeting}
        className={`absolute z-4 -translate-1/2 ${splash === "done" ? "" : "invisible"}`}
      >
        <Logo id="hero-logo" className="size-10 lg:size-12" />
      </span>

      <ul
        style={{ height: layout.height }}
        className="pointer-events-none absolute inset-x-0 top-0 z-3"
      >
        {/* The lines leave the logo along the frame: down the edge of the cell, then across */}
        {layout.isWide && (
          <li
            aria-hidden="true"
            style={{ top: layout.lines[0], height: 3 * layout.drop }}
            className={`absolute -left-hair border-l border-ink transition-[scale] duration-1100 ease-frame ${isShut ? "scale-y-9" : ""}`}
          />
        )}
        {Names.map((name, index) => (
          <LayerRow
            key={name}
            index={index}
            name={name}
            report={scene.reports[index]}
            layout={layout}
            open={open}
            isLit={index === marked || index === hovered}
            isUsed={isUsed}
            isShut={isShut}
            onHover={setHovered}
            onPress={toggle}
          />
        ))}
      </ul>

      <p role="status" className="sr-only">
        {isOpen ? Layers[open].about : ""}
      </p>
    </div>
  );
}

export default LayerStack;
