import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  useInView,
} from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { preload } from "react-dom";
import OrderPointSlide from "./OrderPointSlide.tsx";
import OrderPointTab from "./OrderPointTab.tsx";
import RunLine from "../display/RunLine.tsx";
import { useMotion } from "../../hooks/useMotion.ts";
import { useOrderDemo } from "../../hooks/useOrderDemo.ts";
import { useTheme } from "../../hooks/useTheme.ts";
import { DataService } from "../../services/dataService.tsx";
import { ScreenService } from "../../services/screenService.ts";
import type { ProjectGallerySlide } from "../../types/projectGallerySlide.ts";

const Reels = DataService.getReels();

// OrderPoint's apps on their devices. The slides take turns until somebody picks one or uses it.
function OrderPointShow({
  name,
  slides,
}: {
  name: string;
  slides: ProjectGallerySlide[];
}) {
  const id = useId();
  const show = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const [isChosen, setIsChosen] = useState(false);
  const isSeen = useInView(show, { margin: "-25% 0px" });
  const isNear = useInView(show, { margin: "60% 0px", once: true });
  const theme = useTheme();
  const { reduced } = useMotion();
  const { state, take, actions } = useOrderDemo(show);
  const slide = slides[at];
  const next = (at + 1) % slides.length;

  // The screenshots of the next slide are there before it is
  useEffect(() => {
    if (!isNear) {
      return;
    }

    Reels.filter((reel) => slides[next].reels?.includes(reel.id))
      .flatMap((reel) => reel.frames)
      .forEach((frame) =>
        preload(ScreenService.get(frame.screen, theme), { as: "image" }),
      );
  }, [isNear, next, slides, theme]);

  const choose = (index: number) => {
    setAt(index);
    setIsChosen(true);
  };

  const use = () => {
    take();
    setIsChosen(true);
  };

  const move = (event: KeyboardEvent) => {
    const target = {
      ArrowRight: next,
      ArrowDown: next,
      ArrowLeft: (at + slides.length - 1) % slides.length,
      ArrowUp: (at + slides.length - 1) % slides.length,
      Home: 0,
      End: slides.length - 1,
    }[event.key];

    if (target === undefined) {
      return;
    }

    event.preventDefault();
    choose(target);
    tabs.current!.querySelectorAll<HTMLElement>("[role=tab]")[target].focus();
  };

  return (
    <>
      <div
        ref={show}
        id={id}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${at}`}
        onPointerDown={use}
        onKeyDown={use}
        className="[container-type:size] cell h-[min(130vw,620px)] overflow-clip bg-raise sm:h-[min(66vw,760px)] lg:h-[clamp(460px,min(52vw,100svh-190px),820px)]"
      >
        {/* Only the part of Motion that fades is loaded */}
        <LazyMotion features={domAnimation}>
          <AnimatePresence initial={false}>
            <m.div
              key={slide.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.28, ease: "linear" }}
              className="absolute inset-0"
            >
              <OrderPointSlide id={slide.id} app={{ state, ...actions }} />
              {/* On phones the tabs have no room for the captions */}
              <p
                className={`absolute inset-x-pad bottom-3.5 z-3 text-center text-2xs text-graphite ${slide.hint ? "" : "sm:hidden"}`}
              >
                {slide.hint ?? slide.caption}
              </p>
            </m.div>
          </AnimatePresence>
        </LazyMotion>
      </div>

      <div
        ref={tabs}
        role="tablist"
        aria-label={`The apps of ${name}`}
        onKeyDown={move}
        className="cells grid-cols-2 sm:grid-cols-3 lg:grid-cols-6"
      >
        {slides.map((item, index) => (
          <OrderPointTab
            key={item.id}
            index={index}
            title={item.title}
            caption={item.caption}
            panelId={id}
            isShown={index === at}
            onShow={() => choose(index)}
          >
            {index === at && (
              <RunLine
                key={`${at} ${isChosen}`}
                seconds={item.seconds}
                isRunning={!isChosen}
                isSeen={isSeen}
                onEnd={() => setAt(next)}
              />
            )}
          </OrderPointTab>
        ))}
      </div>
    </>
  );
}

export default OrderPointShow;
