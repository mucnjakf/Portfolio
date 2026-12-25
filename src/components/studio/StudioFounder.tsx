import DirectDrawing from "./DirectDrawing.tsx";
import portrait from "../../assets/portrait.webp";
import { DataService } from "../../services/dataService.tsx";
import { FormatService } from "../../services/formatService.ts";

function StudioFounder() {
  const { tagline, description, role, note } = DataService.getStudio();
  const { fullName } = DataService.getProfile();

  return (
    <div className="cells sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] sm:grid-rows-[1fr_auto]">
      <figure className="cell aspect-square bg-raise sm:row-span-2 sm:aspect-auto sm:min-h-[420px] lg:min-h-[560px]">
        <img
          src={portrait}
          width="1200"
          height="1260"
          loading="lazy"
          alt={`Portrait of ${fullName}`}
          className="absolute inset-0 size-full object-cover object-top"
        />
      </figure>

      <div className="cell grid content-between gap-[clamp(30px,4vw,56px)] p-pad">
        <div className="grid gap-[clamp(16px,1.6vw,24px)]">
          <p className="text-3xl font-medium">
            {FormatService.sentences(tagline).map((sentence) => (
              <span key={sentence} className="block">
                {sentence}
              </span>
            ))}
          </p>
          <p className="max-w-[62ch] text-soft">{description}</p>
        </div>

        <p className="grid gap-0.5 font-medium">
          {fullName}
          <span className="text-xs font-normal text-graphite">{role}</span>
        </p>
      </div>

      <DirectDrawing note={note} />
    </div>
  );
}

export default StudioFounder;
