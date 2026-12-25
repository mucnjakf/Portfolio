import { useRef } from "react";
import { useStory } from "../../hooks/useStory.ts";
import { DataService } from "../../services/dataService.tsx";

const Boards = DataService.getBoards();
// The tasks of every column at first, and how dark the square of each priority is
const Columns = [[2, 3], [1], [0]];
const Moving = 1;
const Priorities = ["bg-ink", "bg-ink/50", "bg-ink/22", "bg-ink/50"];

// TaskMaster: a task gets done, and the board is read in its three languages
function TaskMasterScene() {
  const scene = useRef<HTMLDivElement>(null);
  const moment = useStory(scene, [1.5, 1.5, 1.7, 1.7, 1.1], { rest: 0 });
  const isMoved = moment > 0 && moment < 4;
  const at = moment === 2 ? 1 : moment === 3 ? 2 : 0;
  const board = Boards[at];

  return (
    <div
      ref={scene}
      className="absolute inset-0 flex flex-col gap-[18px] bg-face p-[26px] text-[14.5px] leading-[1.35]"
    >
      <div className="flex items-center justify-between text-[21px] font-medium">
        {board.title}
        <span className="flex gap-0.5 text-[14px] leading-normal">
          {Boards.map((other, index) => (
            <span
              key={other.language}
              className={`px-[13px] py-[5px] transition-colors duration-300 ${index === at ? "bg-ink text-paper" : "text-graphite"}`}
            >
              {other.language}
            </span>
          ))}
        </span>
      </div>

      <div className="grid flex-1 grid-cols-3 gap-3.5">
        {Columns.map((tasks, column) => (
          <div key={column} className="bg-paper p-3.5">
            <b className="mb-3 block text-[15px]">{board.columns[column]}</b>
            {tasks.map((task) => (
              <div
                key={task}
                className={`relative mb-2.5 border border-rule bg-face px-3.5 py-[13px] ${
                  task === Moving
                    ? `z-2 transition-[translate] duration-800 ease-out ${isMoved ? "translate-x-[calc(100%+42px)] translate-y-[92px]" : ""}`
                    : ""
                }`}
              >
                {board.tasks[task]}
                <span className="mt-2 flex items-center gap-1.5 text-[13px] text-graphite">
                  <span className={`size-2 ${Priorities[task]}`} />
                  {board.priorities[task]}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default TaskMasterScene;
