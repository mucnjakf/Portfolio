import { useId } from "react";
import ProjectScene from "./ProjectScene.tsx";
import CellLink from "../button/CellLink.tsx";
import FoldButton from "../button/FoldButton.tsx";
import TechTags from "../display/TechTags.tsx";
import { DataService } from "../../services/dataService.tsx";
import { FormatService } from "../../services/formatService.ts";
import type { OtherProject } from "../../types/otherProject.ts";

// A smaller project. In a list that folds, its name is the head, and the first sentence about it
// is enough.
function OtherProjectCard({
  project,
  isFolding,
  isOpen,
  onFold,
}: {
  project: OtherProject;
  isFolding: boolean;
  isOpen: boolean;
  onFold: (isOpen: boolean) => void;
}) {
  const { name, brow, year, description, techStack } = project;
  const { github } = DataService.getProfile().socialLinks;
  const id = useId();

  return (
    <article id={`project-${name}`} className="cell grid">
      {isFolding && (
        <h4 className="font-medium">
          <FoldButton
            partId={id}
            isOpen={isOpen}
            onPress={() => onFold(!isOpen)}
          >
            <span className="grid gap-0.5 text-lg">
              {name}
              <span className="text-xs font-normal text-graphite">
                {brow}, {year}
              </span>
            </span>
          </FoldButton>
        </h4>
      )}

      <div id={id} hidden={!isOpen} className="grid grid-rows-[auto_1fr_auto]">
        {isOpen && (
          <>
            <div className="bg-raise p-[clamp(18px,2.25vw,32px)]">
              <ProjectScene name={name} />
            </div>

            <div className="grid content-start gap-2.5 px-pad pt-[22px] pb-pad sm:grid-rows-[auto_auto_1fr_auto]">
              {!isFolding && (
                <>
                  <p className="flex justify-between gap-4 text-xs text-graphite">
                    <span>{brow}</span>
                    <span>{year}</span>
                  </p>
                  <h4 className="text-xl font-medium">{name}</h4>
                </>
              )}
              <p className="text-base text-soft">
                {isFolding
                  ? FormatService.sentences(description)[0]
                  : description}
              </p>
              <TechTags tags={techStack} className="mt-2" />
            </div>

            <CellLink
              href={`${github}/${name}`}
              label={`View on GitHub: ${name}`}
              className="min-h-16 border-t border-rule py-3.5"
            >
              View on GitHub
            </CellLink>
          </>
        )}
      </div>
    </article>
  );
}

export default OtherProjectCard;
