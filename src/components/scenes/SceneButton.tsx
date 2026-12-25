// The button of a drawn app. Pressed, it gives way and turns over like the page's own.
function SceneButton({
  text,
  isPressed,
  isDone,
}: {
  text: string;
  isPressed: boolean;
  isDone: boolean;
}) {
  return (
    <span
      className={`block border pt-[11px] pb-3 text-center font-medium transition duration-140 ${
        isPressed
          ? "scale-94 border-ink bg-face text-ink"
          : isDone
            ? "border-edge bg-face text-graphite"
            : "border-ink bg-ink text-paper"
      }`}
    >
      {isDone ? "Saved" : text}
    </span>
  );
}

export default SceneButton;
