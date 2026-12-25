import type { AppTheme } from "../../types/appTheme.ts";

function ThemeSwatch({
  theme,
  isWorn,
  onPick,
}: {
  theme: AppTheme;
  isWorn: boolean;
  onPick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={theme.name}
      aria-pressed={isWorn}
      onClick={onPick}
      className="group grid h-11 place-items-center"
    >
      <span
        style={{
          background: `linear-gradient(135deg, ${theme.background} 50%, ${theme.accent} 50%)`,
        }}
        className={`size-5 outline transition-[outline-color,scale] ease-frame group-hover:scale-120 group-hover:outline-ink group-active:scale-90 ${
          isWorn ? "outline-2 outline-offset-3 outline-ink" : "outline-edge"
        }`}
      />
    </button>
  );
}

export default ThemeSwatch;
