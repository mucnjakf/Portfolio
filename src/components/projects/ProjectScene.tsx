import type { ElementType } from "react";
import Screen from "../devices/Screen.tsx";
import BillTrackerScene from "../scenes/BillTrackerScene.tsx";
import BookifyScene from "../scenes/BookifyScene.tsx";
import DevHabitScene from "../scenes/DevHabitScene.tsx";
import GymLogScene from "../scenes/GymLogScene.tsx";
import PoseidonScene from "../scenes/PoseidonScene.tsx";
import TaskMasterScene from "../scenes/TaskMasterScene.tsx";

const SceneMap: Record<string, ElementType | undefined> = {
  Bookify: BookifyScene,
  DevHabit: DevHabitScene,
  GymLog: GymLogScene,
  BillTracker: BillTrackerScene,
  Poseidon: PoseidonScene,
  TaskMaster: TaskMasterScene,
};

// The drawing of a project in use. It is 640x400, and as large as there is room. Without one the
// project's name stands there.
function ProjectScene({ name }: { name: string }) {
  const Scene = SceneMap[name];

  return (
    <div
      role="img"
      aria-label={Scene ? `${name} in use` : name}
      className="relative aspect-[640/400] after:pointer-events-none after:absolute after:-inset-hair after:border after:border-edge"
    >
      <Screen width={640} height={400} className="absolute inset-0 select-none">
        {Scene ? (
          <Scene />
        ) : (
          <p className="grid size-full place-items-center bg-face text-[56px] font-medium tracking-tighter">
            {name}
          </p>
        )}
      </Screen>
    </div>
  );
}

export default ProjectScene;
