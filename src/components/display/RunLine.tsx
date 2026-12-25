import { useMotion } from "../../hooks/useMotion.ts";

// Runs along the top of what is shown now. When it gets to the end, the next one takes its turn.
function RunLine({
  seconds,
  isRunning,
  isSeen,
  onEnd,
}: {
  seconds: number;
  isRunning: boolean;
  isSeen: boolean;
  onEnd: () => void;
}) {
  const { reduced, paused } = useMotion();
  const runs = isRunning && !reduced;

  return (
    <span
      aria-hidden="true"
      style={{
        animationDuration: `${seconds}s`,
        animationPlayState: isSeen && !paused ? undefined : "paused",
      }}
      onAnimationEnd={onEnd}
      className={`pointer-events-none absolute inset-x-0 -top-hair h-0.5 origin-left bg-ink ${runs ? "animate-run" : ""}`}
    />
  );
}

export default RunLine;
