import { useRef } from "react";
import type { ReactNode } from "react";
import { useStory } from "../../hooks/useStory.ts";
import { DataService } from "../../services/dataService.tsx";

const Samples = DataService.getApiSamples();
// Letters written at a time
const Pace = 2;

// A request is typed, and the answer comes back line by line
function ApiScene({
  project,
  children,
}: {
  project: string;
  children?: (isDone: boolean) => ReactNode;
}) {
  const scene = useRef<HTMLDivElement>(null);
  const { url, body } = Samples.find((sample) => sample.project === project)!;
  const keys = Math.ceil(url.length / Pace);
  const moments = [...Array.from({ length: keys }, () => 0.032), 0.35, 6.4];
  const moment = useStory(scene, moments);
  const isDone = moment === moments.length - 1;

  return (
    <div
      ref={scene}
      className="absolute inset-0 flex flex-col gap-4 bg-face p-[26px] text-[15px] leading-normal"
    >
      <div className="flex items-center gap-3 border border-rule px-3.5 py-3 font-mono leading-[1.3] font-medium">
        <b className="bg-ink px-2 py-1 text-paper">GET</b>
        <span className="min-w-0 truncate">
          {url.slice(0, (moment + 1) * Pace)}
        </span>
        <span
          className={`-ml-2.5 h-[1.05em] w-0.5 bg-ink ${isDone ? "opacity-0" : ""}`}
        />
      </div>

      <div className="flex justify-between text-[14px] text-graphite">
        <b
          className={`text-ink transition-opacity duration-300 ${isDone ? "" : "opacity-0"}`}
        >
          200 OK
        </b>
        Sample response
      </div>

      {children?.(isDone)}

      <div
        className={`min-h-0 flex-1 overflow-hidden bg-paper px-5 py-[18px] font-mono leading-[1.62] whitespace-pre transition-opacity duration-300 ${isDone ? "" : "opacity-0"}`}
      >
        {JSON.stringify(body, null, 2)
          .split("\n")
          .map((line, index) => {
            const [, space, key = "", value] = line.match(
              /^(\s*)("[^"]+": )?(.*)$/,
            )!;

            return (
              <span
                key={index}
                style={{ transitionDelay: isDone ? `${index * 45}ms` : "0ms" }}
                className={`block transition-[opacity,translate] duration-350 ease-out ${isDone ? "" : "translate-y-[5px] opacity-0"}`}
              >
                {space}
                <span className="text-graphite">{key}</span>
                {value}
              </span>
            );
          })}
      </div>
    </div>
  );
}

export default ApiScene;
