import { useRef } from "react";
import SceneButton from "./SceneButton.tsx";
import { useEntries } from "../../hooks/useEntries.ts";
import { DataService } from "../../services/dataService.tsx";
import type { Workout } from "../../types/workout.ts";

const { week, today, new: entries } = DataService.getWorkouts();
const Days = ["M", "T", "W", "T", "F", "S", "S"];
const Categories: Record<Workout["category"], string> = {
  Strength: "border-ink bg-ink",
  Cardio:
    "border-ink bg-[repeating-linear-gradient(135deg,var(--color-ink)_0_1.5px,transparent_1.5px_5px)]",
  Mobility: "border-ink bg-face",
};
// Pixels for every minute
const Scale = 3.2;
// The button, the saved workout, its name, and then one set after the other
const Phases = [0.28, 2.4, 0.7, 0.2, 0.2, 0.2, 1.1];

// GymLog: a week of workouts, each as high as it was long, and the one that is being written down
function GymLogScene() {
  const scene = useRef<HTMLDivElement>(null);
  const { at, saved, isPressed, isSaved, written } = useEntries(
    scene,
    entries.length,
    Phases,
  );
  const entry = entries[at];
  const days = week.map((workouts, day) =>
    day === today ? [...workouts, ...entries.slice(0, saved)] : workouts,
  );
  const all = days.flat();
  const minutes = all.reduce((sum, workout) => sum + workout.minutes, 0);

  return (
    <div
      ref={scene}
      className="absolute inset-0 grid grid-cols-[minmax(0,1fr)_236px] bg-face text-[16px] leading-[1.3]"
    >
      <div className="flex flex-col px-[26px] pt-6 pb-5">
        <div className="flex items-baseline justify-between">
          <b className="text-[24px] tracking-[-0.02em]">This week</b>
          <span className="text-[15px] text-graphite tabular-nums">
            {all.length} workouts, {Math.floor(minutes / 60)} h {minutes % 60}{" "}
            min
          </span>
        </div>

        <div className="mt-3 flex gap-4 text-[14.5px] text-graphite">
          {Object.entries(Categories).map(([name, look]) => (
            <span key={name} className="flex items-center gap-1.5">
              <span className={`size-[11px] border ${look}`} />
              {name}
            </span>
          ))}
        </div>

        <div className="grid flex-1 grid-cols-7 gap-2.5">
          {days.map((workouts, day) => (
            <div key={day} className="flex flex-col">
              <div className="flex flex-1 flex-col-reverse gap-[3px] border-b border-edge pb-[3px]">
                {workouts.map((workout) => (
                  <span
                    key={workout.exercise}
                    style={{ height: workout.minutes * Scale }}
                    className={`flex-none border transition-[opacity,translate] duration-420 ease-frame starting:-translate-y-10 starting:opacity-0 ${Categories[workout.category]}`}
                  />
                ))}
              </div>
              <span
                className={`relative pt-1.5 text-center text-[15px] ${day === today ? "font-medium" : "text-graphite"}`}
              >
                {Days[day]}
                {day === today && (
                  <span className="absolute inset-x-0 -top-px border-t-2 border-ink" />
                )}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col border-l border-edge px-[22px] pt-6 pb-[22px]">
        <span className="text-[14.5px] text-graphite">New workout</span>
        <b className="mt-1 text-[21px] tracking-[-0.02em]">{entry.exercise}</b>
        <span className="flex items-center gap-1.5 text-[15px] text-soft">
          <span
            className={`size-[11px] border ${Categories[entry.category]}`}
          />
          {entry.category}
        </span>

        <div className="mt-5 grid grid-cols-[1fr_auto] items-center gap-y-2.5 border-t border-rule pt-4">
          <span className="text-[14.5px] text-graphite">Sets</span>
          <span className="flex gap-[5px]">
            {Array.from({ length: entry.sets }, (_, set) => (
              <span
                key={set}
                className={`size-4 border border-ink transition-colors duration-140 ${set < written ? "bg-ink" : ""}`}
              />
            ))}
          </span>
          <span className="text-[14.5px] text-graphite">Reps</span>
          <span className="text-right tabular-nums">{entry.reps}</span>
          <span className="text-[14.5px] text-graphite">Duration</span>
          <span className="text-right tabular-nums">{entry.minutes} min</span>
        </div>

        <div className="mt-auto">
          <SceneButton
            text="Save workout"
            isPressed={isPressed}
            isDone={isSaved}
          />
        </div>
      </div>
    </div>
  );
}

export default GymLogScene;
