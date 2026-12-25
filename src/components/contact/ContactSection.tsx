import ButtonLinkPrimary from "../button/ButtonLinkPrimary.tsx";
import ContactRow from "./ContactRow.tsx";
import CopyButton from "./CopyButton.tsx";
import { DataService } from "../../services/dataService.tsx";

// What to do on the left, where to find me on the right
function ContactSection() {
  const { fullName, resume, socialLinks } = DataService.getProfile();
  const { contactUrl } = DataService.getStudio();

  return (
    <section id="contact" aria-labelledby="contact-title" className="band">
      <div className="cells lg:grid-cols-2">
        <div className="cell grid content-center gap-[clamp(18px,1.8vw,28px)] px-pad py-section">
          <h2 id="contact-title" className="max-w-[14ch] text-4xl font-medium">
            Tell me what you are trying to build
            <span
              aria-hidden="true"
              className="ml-[0.07em] inline-block size-[0.15em] animate-blink bg-current"
            />
          </h2>

          <p className="max-w-[50ch] text-lead text-soft">
            A sentence or two is enough to start.
          </p>

          <div className="mt-1.5">
            <ButtonLinkPrimary text="Start a project" href={contactUrl} />
          </div>
        </div>

        <div className="cells auto-rows-[minmax(82px,1fr)]">
          <div className="cell grid grid-cols-[minmax(0,1fr)_auto]">
            <ContactRow label="Email" href={`mailto:${socialLinks.email}`}>
              {/* 12.5 times its text size wide. On narrow phones it gets smaller, to stay on one
                  line beside the arrow. */}
              <span className="text-[min(1em,calc((100cqw-36px)/12.5))] whitespace-nowrap">
                {socialLinks.email}
              </span>
            </ContactRow>
            <CopyButton text={socialLinks.email} label="Copy my email" />
          </div>

          <div className="cell">
            <ContactRow
              label="Phone"
              href={`tel:${socialLinks.phone.replace(/\s/g, "")}`}
            >
              {socialLinks.phone}
            </ContactRow>
          </div>

          <div className="cell">
            <ContactRow label="Resume" href={resume}>
              {fullName}, PDF
            </ContactRow>
          </div>

          <div className="cell">
            <ContactRow label="Minimalist studio" href={socialLinks.minimalist}>
              minimalist.hr
            </ContactRow>
          </div>

          <div className="cell">
            <ContactRow label="LinkedIn" href={socialLinks.linkedin}>
              in/mucnjakf
            </ContactRow>
          </div>

          <div className="cell">
            <ContactRow label="GitHub" href={socialLinks.github}>
              mucnjakf
            </ContactRow>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
