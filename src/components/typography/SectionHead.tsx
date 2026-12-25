import type { ReactNode } from "react";

// The head of a section, or of a part of one. Children stand at its right end.
function SectionHead({
  id,
  title,
  description,
  isPart = false,
  children,
}: {
  id?: string;
  title: string;
  description?: string;
  isPart?: boolean;
  children?: ReactNode;
}) {
  const Heading = isPart ? "h3" : "h2";

  return (
    <div
      className={`cell grid gap-x-pad gap-y-2.5 px-pad pb-[clamp(26px,3vw,48px)] lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end ${
        isPart ? "pt-[clamp(40px,4.6vw,72px)]" : "pt-section"
      }`}
    >
      <div className="grid gap-[clamp(12px,1.2vw,18px)]">
        <Heading
          id={id}
          className={`font-medium ${isPart ? "text-2xl" : "text-3xl"}`}
        >
          {title}
        </Heading>

        {description && <p className="max-w-[78ch] text-soft">{description}</p>}
      </div>

      {children}
    </div>
  );
}

export default SectionHead;
