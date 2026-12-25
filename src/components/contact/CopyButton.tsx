import { LuCheck, LuCopy } from "react-icons/lu";
import LineIcon from "../display/LineIcon.tsx";
import { useCopy } from "../../hooks/useCopy.ts";

function CopyButton({ text, label }: { text: string; label: string }) {
  const { isCopied, copy } = useCopy(text);

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={label}
      className="act grid w-[calc(2*var(--spacing-pad)+20px)] place-items-center border-l border-rule text-soft hover:text-ink"
    >
      <LineIcon icon={isCopied ? LuCheck : LuCopy} size={20} />
      <span role="status" className="sr-only">
        {isCopied ? "Copied" : ""}
      </span>
    </button>
  );
}

export default CopyButton;
