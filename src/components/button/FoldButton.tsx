import type { ReactNode } from "react";
import { LuMinus, LuPlus } from "react-icons/lu";
import LineIcon from "../display/LineIcon.tsx";

// The head of a part that opens under it. "partId" is the part.
function FoldButton({
  partId,
  isOpen,
  onPress,
  children,
}: {
  partId: string;
  isOpen: boolean;
  onPress: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-expanded={isOpen}
      aria-controls={partId}
      onClick={onPress}
      className="act flex min-h-16 w-full items-center justify-between gap-4 px-pad py-3.5 text-left"
    >
      {children}
      <LineIcon icon={isOpen ? LuMinus : LuPlus} size={20} />
    </button>
  );
}

export default FoldButton;
