import { useInView } from "motion/react";
import { Fragment, useId, useRef, useState } from "react";
import AppModel from "./AppModel.tsx";
import StudioWorkCase from "./StudioWorkCase.tsx";
import SystemModel from "./SystemModel.tsx";
import WebsiteModel from "./WebsiteModel.tsx";
import RunLine from "../display/RunLine.tsx";
import { useLiveModels } from "../../hooks/useLiveModels.ts";
import { useMediaQuery } from "../../hooks/useMediaQuery.ts";
import type { StudioWork } from "../../types/studioWork.ts";

const ModelMap = {
  system: SystemModel,
  app: AppModel,
  website: WebsiteModel,
};

// The studio's projects. On wide screens one stage shows them in turn, until somebody picks one or
// uses what is on it. Elsewhere they follow each other.
function StudioWorks({ works }: { works: StudioWork[] }) {
  const id = useId();
  const show = useRef<HTMLDivElement>(null);
  const isWide = useMediaQuery("(min-width: 60rem)");
  const isSeen = useInView(show, { margin: "-25% 0px" });
  const [at, setAt] = useState(0);
  const [isChosen, setIsChosen] = useState(false);

  useLiveModels(show);

  return (
    <div
      ref={show}
      style={{
        gridTemplateRows: isWide
          ? works.map((_, index) => (index === at ? "1fr" : "auto")).join(" ")
          : undefined,
      }}
      className="cells lg:min-h-[clamp(640px,52vw,860px)] lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]"
    >
      {works.map((work, index) => {
        const Model = ModelMap[work.id];
        const isShown = !isWide || index === at;

        return (
          <Fragment key={work.id}>
            <div
              id={`${id}-${work.id}`}
              onPointerDown={() => setIsChosen(true)}
              className={`group/stage cell grid content-center justify-items-center overflow-clip bg-raise px-[clamp(16px,2.6vw,44px)] py-[clamp(26px,6vw,60px)] transition-[opacity,visibility] lg:col-start-1 lg:row-[1/-1] ${
                isShown ? "duration-320" : "invisible opacity-0 duration-240"
              }`}
            >
              <Model name={work.name} />
            </div>

            <StudioWorkCase
              work={work}
              others={isWide ? works.filter((other) => other !== work) : []}
              stageId={`${id}-${work.id}`}
              isButton={isWide}
              isShown={isShown}
              onShow={() => {
                setAt(index);
                setIsChosen(true);
              }}
            >
              {isWide && index === at && (
                <RunLine
                  key={`${at} ${isChosen}`}
                  seconds={work.seconds}
                  isRunning={!isChosen}
                  isSeen={isSeen}
                  onEnd={() => setAt((at + 1) % works.length)}
                />
              )}
            </StudioWorkCase>
          </Fragment>
        );
      })}
    </div>
  );
}

export default StudioWorks;
