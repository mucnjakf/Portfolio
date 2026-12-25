import { useEffect, useRef } from "react";
import OtherProjectCard from "./OtherProjectCard.tsx";
import { useFold } from "../../hooks/useFold.ts";
import { useMediaQuery } from "../../hooks/useMediaQuery.ts";
import type { OtherProject } from "../../types/otherProject.ts";

// The project a link of the search, or the address, leads to
function getLinked(projects: OtherProject[]) {
  return projects.findIndex(
    ({ name }) => window.location.hash === `#project-${name}`,
  );
}

// A grid of cards. On phones they are a list, and one is open at a time.
function OtherProjects({ projects }: { projects: OtherProject[] }) {
  const list = useRef<HTMLDivElement>(null);
  const isGrid = useMediaQuery("(min-width: 40rem)");
  const { open, fold } = useFold(list, Math.max(getLinked(projects), 0));

  useEffect(() => {
    if (isGrid) {
      return;
    }

    const follow = () => {
      const index = getLinked(projects);

      if (index >= 0) {
        fold(index, true);
      }
    };

    window.addEventListener("hashchange", follow);

    return () => window.removeEventListener("hashchange", follow);
  }, [isGrid, projects, fold]);

  return (
    <div ref={list} className="cells sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, index) => (
        <OtherProjectCard
          key={project.name}
          project={project}
          isFolding={!isGrid}
          isOpen={isGrid || index === open}
          onFold={(isOpen) => fold(index, isOpen)}
        />
      ))}
    </div>
  );
}

export default OtherProjects;
