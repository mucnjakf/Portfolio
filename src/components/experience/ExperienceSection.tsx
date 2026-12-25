import { useRef, useState } from "react";
import ExperienceChart from "./ExperienceChart.tsx";
import ExperienceJob from "./ExperienceJob.tsx";
import LogoImage from "../display/LogoImage.tsx";
import SectionHead from "../typography/SectionHead.tsx";
import { useReadingPlace } from "../../hooks/useReadingPlace.ts";
import { DataService } from "../../services/dataService.tsx";
import { DateService } from "../../services/dateService.ts";
import type { Contract } from "../../types/contract.ts";
import EnterwellLogo from "../../assets/companies/enterwell.jpg";
import FactoryXLogo from "../../assets/companies/factory-x.jpg";
import InfinumLogo from "../../assets/companies/infinum.jpg";
import KingICTLogo from "../../assets/companies/king-ict.jpg";

const CompanyMap: Record<string, string | undefined> = {
  "Factory X": FactoryXLogo,
  "King ICT": KingICTLogo,
  Infinum: InfinumLogo,
  Enterwell: EnterwellLogo,
};
const Experience = DataService.getExperience();
const Contracts = Experience.flatMap(({ company, projects }) =>
  projects.map((project): Contract => {
    const [start, end] = DateService.getSpan(project.dateRange);

    return { name: project.name, company, start, end };
  }),
);

function ExperienceSection() {
  const list = useRef<HTMLDivElement>(null);
  const { reading, place } = useReadingPlace(list);
  const [pointed, setPointed] = useState(-1);
  const shown = pointed >= 0 ? pointed : reading;

  return (
    <section id="contracts" aria-labelledby="contracts-title" className="band">
      <SectionHead
        id="contracts-title"
        title="Contracts"
        description="A chronological record of collaborations."
      />

      <div className="cells lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="cell">
          {/* As high as the window, so the lines of the years go all the way down it */}
          <div className="relative h-[400px] overflow-clip lg:sticky lg:top-[calc(var(--spacing-header)+var(--hair))] lg:h-[calc(100svh-var(--spacing-header)-var(--hair))] lg:min-h-[480px]">
            <ExperienceChart
              contracts={Contracts}
              shown={shown}
              place={place}
              onPoint={setPointed}
            />
          </div>
        </div>

        <div ref={list} className="cells">
          {Experience.map(({ company, location, projects }) => (
            <div key={company} className="cells">
              <div className="cell grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-0.5 px-pad py-5">
                {CompanyMap[company] && (
                  <LogoImage
                    src={CompanyMap[company]}
                    alt={`${company} logo`}
                    className="row-span-2"
                  />
                )}
                <h3 className="col-start-2 text-xl font-medium">{company}</h3>
                <p className="col-start-2 text-xs text-graphite">{location}</p>
              </div>

              {projects.map((project) => {
                const index = Contracts.findIndex(
                  ({ name }) => name === project.name,
                );

                return (
                  <ExperienceJob
                    key={project.name}
                    id={`contract-${index}`}
                    project={project}
                    isOn={index === shown}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ExperienceSection;
