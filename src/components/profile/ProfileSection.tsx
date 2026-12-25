import { LuArrowUpRight } from "react-icons/lu";
import PartnerMarks from "./PartnerMarks.tsx";
import ProfileFigure from "./ProfileFigure.tsx";
import ProjectMarks from "./ProjectMarks.tsx";
import YearMarks from "./YearMarks.tsx";
import TangleCanvas from "../animation/TangleCanvas.tsx";
import ButtonLinkPrimary from "../button/ButtonLinkPrimary.tsx";
import ButtonLinkSecondary from "../button/ButtonLinkSecondary.tsx";
import LineIcon from "../display/LineIcon.tsx";
import LayerStack from "../layers/LayerStack.tsx";
import PageLink from "../navigation/PageLink.tsx";
import { DataService } from "../../services/dataService.tsx";
import { FormatService } from "../../services/formatService.ts";

// The marks of every highlight, in the same order
const Marks = [YearMarks, ProjectMarks, PartnerMarks];

function ProfileSection() {
  const { fullName, role, description, highlights } = DataService.getProfile();
  const { contactUrl } = DataService.getStudio();
  const [first, ...others] = FormatService.sentences(description);

  return (
    <section id="top" className="band">
      {/* SplashService opens the page over this part */}
      <div
        id="hero"
        className="cells lg:min-h-[max(600px,min(100svh-var(--spacing-header)-178px,800px))] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] xl:grid-cols-2"
      >
        <div className="@container cell flex flex-col justify-center px-pad pt-[clamp(44px,11vw,72px)] pb-[clamp(56px,14vw,92px)] lg:py-12">
          {/* From the edge of the window to the logo: faint behind the text, clear near the logo */}
          <TangleCanvas className="absolute top-0 left-[calc(-1*var(--bleed))] h-full w-[calc(100%+2*var(--bleed))] mask-[linear-gradient(to_bottom,rgb(0_0_0/0.38)_76%,#000)] [--bleed:max(var(--spacing-margin),calc((100vw-1760px)/2))] lg:w-[calc(100%+var(--bleed))] lg:mask-[linear-gradient(to_right,rgb(0_0_0/0.38)_72%,#000_94%)]" />

          <h1 className="relative text-[min(104px,100cqw/7.66)] leading-[0.99] font-medium tracking-[-0.042em] whitespace-nowrap">
            <span className="block">{fullName}</span>{" "}
            <span className="mt-[0.3em] block text-[0.46em] leading-[1.1] tracking-tighter text-soft">
              {role}
            </span>
          </h1>

          {/* Its first sentence is enough on phones, so the layers are in sight */}
          <p className="relative mt-[26px] max-w-[50ch] text-lead text-soft">
            {first} <span className="max-sm:hidden">{others.join(" ")}</span>
          </p>

          {/* Narrower on small phones, to stay next to each other */}
          <div className="relative mt-6 flex flex-wrap gap-2.5 max-[24.25rem]:*:px-3.5 sm:mt-[34px]">
            <ButtonLinkPrimary text="Start a project" href={contactUrl} />
            <ButtonLinkSecondary text="See the projects" href="#projects" />
          </div>
        </div>

        <LayerStack />
      </div>

      <div className="cells sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((highlight, index) => (
          <ProfileFigure
            key={highlight.title}
            title={highlight.title}
            description={highlight.description}
            marks={Marks[index]}
          />
        ))}

        <div className="cell">
          <PageLink
            href={contactUrl}
            className="group act grid h-full content-center gap-1 px-pad py-[18px] lg:min-h-32"
          >
            <strong className="flex items-center gap-2.5 text-lg tracking-snug">
              Available for hire
              <span
                aria-hidden="true"
                className="size-[9px] animate-blink bg-current"
              />
            </strong>
            <span className="flex min-h-11 items-center gap-2.5 text-base font-medium tracking-snug text-soft">
              Start a project
              <LineIcon icon={LuArrowUpRight} move="out" />
            </span>
          </PageLink>
        </div>
      </div>
    </section>
  );
}

export default ProfileSection;
