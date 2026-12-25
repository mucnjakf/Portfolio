import StudioFounder from "./StudioFounder.tsx";
import StudioProcess from "./StudioProcess.tsx";
import StudioServices from "./StudioServices.tsx";
import StudioWorks from "./StudioWorks.tsx";
import ArrowLink from "../button/ArrowLink.tsx";
import CellLink from "../button/CellLink.tsx";
import SectionHead from "../typography/SectionHead.tsx";
import { DataService } from "../../services/dataService.tsx";

function StudioSection() {
  const { url, contactUrl, services, process, works } = DataService.getStudio();

  return (
    <section id="studio" aria-labelledby="studio-title" className="band">
      <SectionHead
        id="studio-title"
        title="Studio"
        description="Where my client work lives, and where your project would be built."
      >
        <ArrowLink text="Visit the studio" href={url} className="lg:-mb-2" />
      </SectionHead>
      <StudioFounder />

      <SectionHead isPart id="services" title="Services" />
      <StudioServices services={services} />

      <SectionHead isPart title="How we work" />
      <StudioProcess steps={process} />

      <SectionHead
        isPart
        id="built"
        title="Built by the studio"
        description="Two working models and a recording of a live website. The full stories are on minimalist.hr."
      />
      <StudioWorks works={works} />

      <div className="cells sm:grid-cols-2">
        <div className="cell">
          <CellLink href={contactUrl}>Start a project</CellLink>
        </div>
        <div className="cell">
          <CellLink href={url}>Visit the studio</CellLink>
        </div>
      </div>
    </section>
  );
}

export default StudioSection;
