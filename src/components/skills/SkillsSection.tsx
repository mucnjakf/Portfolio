import SkillExplorer from "./SkillExplorer.tsx";
import SectionHead from "../typography/SectionHead.tsx";
import { DataService } from "../../services/dataService.tsx";

function SkillsSection({ asked }: { asked: { name: string } | null }) {
  return (
    <section id="skills" aria-labelledby="skills-title" className="band">
      <SectionHead
        id="skills-title"
        title="Skills"
        description="Technologies, tools, and practices across the full stack."
      />
      <SkillExplorer skills={DataService.getSkills()} asked={asked} />
    </section>
  );
}

export default SkillsSection;
