import type { CSSProperties } from "react";

const Plates = [3, 2, 1, 0];
const Layers = 4;

// The four layers of the hero. Each of the first four categories is one of them, and it is pulled
// out while one of its skills is picked. The next category goes through all of the layers, and the
// last one puts them there.
function SkillGlyph({ index, isOn }: { index: number; isOn: boolean }) {
  const isLayer = index < Layers;
  const isPassing = index === Layers;

  return (
    <svg
      viewBox="0 0 64 48"
      width="64"
      height="48"
      aria-hidden="true"
      className="h-auto w-[52px] overflow-visible lg:w-16"
    >
      {Plates.map((plate) => {
        const isOwn = isPassing || plate === (isLayer ? index : 0);
        const isOut = isLayer && isOwn && isOn;

        return (
          <path
            key={plate}
            d="M32 0L62 13L32 26L2 13Z"
            strokeWidth="1.25"
            strokeLinejoin="round"
            style={
              {
                "--place": `${1 + plate * 7}px`,
                translate: isOut
                  ? `13px ${6.6 + plate * 7}px`
                  : `0 ${1 + plate * 7}px`,
                animationDelay: isPassing
                  ? `${plate * 170}ms`
                  : `${(Layers - 1 - plate) * 130}ms`,
              } as CSSProperties
            }
            className={`transition-[translate] duration-420 ease-frame ${
              isOwn
                ? isPassing
                  ? "fill-ink stroke-paper"
                  : "fill-ink stroke-ink"
                : "fill-paper stroke-graphite"
            } ${isLayer ? "" : isPassing ? "animate-pass" : "animate-stack"}`}
          />
        );
      })}
    </svg>
  );
}

export default SkillGlyph;
