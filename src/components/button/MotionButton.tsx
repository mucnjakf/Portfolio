import { LuPause, LuPlay } from "react-icons/lu";
import { useMotion } from "../../hooks/useMotion.ts";
import { MotionService } from "../../services/motionService.ts";

// Stops everything that moves on its own. Where the system asks for less motion nothing does.
function MotionButton({ className = "" }: { className?: string }) {
  const { reduced, paused } = useMotion();
  const Icon = paused ? LuPlay : LuPause;

  if (reduced) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={MotionService.toggle}
      aria-label={paused ? "Play motion" : "Pause motion"}
      className={`grid size-12 place-items-center border border-edge bg-paper transition-colors hover:border-ink hover:bg-ink hover:text-paper active:translate-y-px ${className}`}
    >
      <Icon
        size={18}
        strokeWidth={0}
        aria-hidden="true"
        className="fill-current"
      />
    </button>
  );
}

export default MotionButton;
