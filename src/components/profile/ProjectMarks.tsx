import type { MarksProps } from "../../propTypes/marksProps.ts";

const Columns = 8;

// One mark for each project
function ProjectMarks({ goal, count, turn }: MarksProps) {
  const projects = Array.from({ length: goal }, (_, index) => index);
  const top = 31 - Math.ceil(goal / Columns) * 6;

  return projects.map((project) => (
    <rect
      key={project}
      x={1 + (project % Columns) * 12}
      y={top + Math.floor(project / Columns) * 12}
      width={6}
      height={6}
      className={`origin-center fill-ink stroke-none transition-[opacity,scale] duration-240 ease-frame [transform-box:fill-box] ${project < count ? "" : "opacity-18"} ${project === turn ? "scale-170" : ""}`}
    />
  ));
}

export default ProjectMarks;
