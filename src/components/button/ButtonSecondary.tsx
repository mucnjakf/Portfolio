import type { MouseEventHandler } from "react";

// isPointed lights it from elsewhere, where pressing something else does the same
function ButtonSecondary({
  text,
  isPointed = false,
  onClick,
}: {
  text: string;
  isPointed?: boolean;
  onClick: MouseEventHandler<HTMLButtonElement>;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex min-h-12 items-center justify-center border px-[22px] text-base leading-none font-medium tracking-snug transition-colors hover:border-ink hover:bg-ink hover:text-paper active:translate-y-px ${
        isPointed
          ? "border-ink bg-ink text-paper"
          : "border-edge bg-paper text-ink"
      }`}
    >
      {text}
    </button>
  );
}

export default ButtonSecondary;
