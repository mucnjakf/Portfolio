import { useRef } from "react";
import type { CSSProperties } from "react";
import EducationCertificate from "./EducationCertificate.tsx";
import EducationClimb from "./EducationClimb.tsx";
import EducationSchool from "./EducationSchool.tsx";
import SectionHead from "../typography/SectionHead.tsx";
import { useStory } from "../../hooks/useStory.ts";
import { DataService } from "../../services/dataService.tsx";

const Schools = DataService.getEducation();
const Ranges = Schools.map((school) => school.dateRange).reverse();
const Certificates = DataService.getCertificates();

// Seconds. They are signed one after the other, stay that way for a while, and are blank again.
const Moments = [...Certificates.map(() => 1.3), 6, 1.2];
const Signed = Certificates.length;

function EducationSection() {
  const papers = useRef<HTMLDivElement>(null);
  const moment = useStory(papers, Moments, { first: 0.8, rest: Signed });

  return (
    <section id="education" aria-labelledby="education-title" className="band">
      <SectionHead
        id="education-title"
        title="Education"
        description="Academic background and professional certifications."
      />

      {/* The newest school comes first, and on wide screens it is the highest step on the right.
          The sheet's own sides go on beside the steps, so the line climbs from one to the other. */}
      <div
        style={
          {
            "--columns": `repeat(${Schools.length}, minmax(0, 1fr))`,
            "--rows": `repeat(${Schools.length - 1}, var(--step)) auto`,
          } as CSSProperties
        }
        className="relative cells before:pointer-events-none before:absolute before:-inset-x-hair before:inset-y-0 before:border-x before:border-rule lg:grid-cols-(--columns) lg:grid-rows-(--rows) lg:pt-8 lg:[--step:clamp(44px,4.4vw,68px)]"
      >
        <EducationClimb ranges={Ranges} />
        {Schools.map((school, index) => (
          <EducationSchool
            key={school.degree}
            school={school}
            area={`${index + 1} / ${Schools.length - index} / ${Schools.length + 1}`}
          />
        ))}
      </div>

      <SectionHead
        isPart
        title="Certificates"
        description="Microsoft Technology Associate exams in software development, databases and the web."
      />

      <div ref={papers} className="cells lg:grid-cols-3">
        {Certificates.map((certificate, index) => (
          <div key={certificate.name} className="cell">
            <EducationCertificate
              certificate={certificate}
              isSigned={moment >= index && moment <= Signed}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default EducationSection;
