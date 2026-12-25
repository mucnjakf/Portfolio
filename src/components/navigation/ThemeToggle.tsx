import { ThemeService } from "../../services/themeService.ts";

// A square that slides to the other side, and leans to it when it is pointed at
function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={ThemeService.toggle}
      aria-label="Switch between the dark and the light theme"
      className="group grid size-11 place-items-center focus-visible:-outline-offset-6"
    >
      <span className="flex h-5 w-9 items-center border border-edge px-[3px] transition-colors group-hover:border-ink group-active:bg-press">
        <span className="size-3 translate-x-[calc(18px-2*var(--hair))] bg-ink transition-transform duration-240 ease-frame group-hover:translate-x-[calc(15px-2*var(--hair))] dark:translate-x-0 dark:group-hover:translate-x-[3px]" />
      </span>
    </button>
  );
}

export default ThemeToggle;
