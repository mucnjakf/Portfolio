import ApiScene from "./ApiScene.tsx";

const Levels = ["bg-rule", "bg-ink/28", "bg-ink/58", "bg-ink"];
const Pattern = [0, 1, 2, 1, 3, 2, 0, 1, 3, 2, 1];
const Length = 120;
const Streak = 12;
// Every day of four months. The streak is the last twelve, with a day off before it.
const Days = Array.from({ length: Length }, (_, day) =>
  day >= Length - Streak
    ? 2 + (day % 2)
    : day === Length - Streak - 1
      ? 0
      : Pattern[(day * 7 + (day % 5) * 3) % 11],
);

function DevHabitScene() {
  return (
    <ApiScene project="DevHabit">
      {(isDone) => (
        <div className="grid grid-cols-[repeat(30,1fr)] gap-1">
          {Days.map((level, day) => (
            <span
              key={day}
              style={{ transitionDelay: isDone ? `${day * 7}ms` : "0ms" }}
              className={`aspect-square transition-colors duration-400 ${Levels[isDone ? level : 0]}`}
            />
          ))}
        </div>
      )}
    </ApiScene>
  );
}

export default DevHabitScene;
