import { WorkService } from "../../services/workService.ts";

// A skill. One that was used somewhere is a button, which shows where.
function SkillTag({
  id,
  name,
  isMain,
  isPicked,
  onPick,
}: {
  id: string;
  name: string;
  isMain: boolean;
  isPicked: boolean;
  onPick: () => void;
}) {
  const uses = WorkService.getUses(name).length;
  const className = `text-xs outline outline-(length:--hair) ${
    isMain ? "text-ink outline-edge" : "text-soft outline-rule"
  }`;

  if (!uses) {
    return <li className={`px-[9px] py-[5px] ${className}`}>{name}</li>;
  }

  return (
    <li className={className}>
      <button
        type="button"
        data-id={id}
        data-skill={name}
        data-main={isMain || undefined}
        aria-pressed={isPicked}
        aria-label={`${name}, used in ${uses} of ${WorkService.getCount()}`}
        onClick={onPick}
        onPointerEnter={(event) => event.pointerType === "mouse" && onPick()}
        onFocus={(event) => event.target.matches(":focus-visible") && onPick()}
        className={`group relative flex items-baseline gap-1.5 px-[9px] py-[5px] transition-colors hover:outline hover:outline-(length:--hair) hover:outline-offset-2 hover:outline-ink active:translate-y-px pointer-coarse:after:absolute pointer-coarse:after:-inset-x-1 pointer-coarse:after:-inset-y-[9px] ${
          isPicked ? "bg-ink text-paper" : "hover:bg-hover hover:text-ink"
        }`}
      >
        {name}
        <span
          aria-hidden="true"
          className={`text-[11.5px] tabular-nums transition-colors ${isPicked ? "" : "text-graphite"}`}
        >
          {uses}
        </span>
      </button>
    </li>
  );
}

export default SkillTag;
