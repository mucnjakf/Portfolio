import { FormatService } from "../../services/formatService.ts";

function CustomerStatusBar() {
  return (
    <div className="flex h-[52px] flex-none items-center justify-between bg-app-card pt-3.5 pr-[30px] pl-9 text-[16px] leading-none font-semibold text-app-ink">
      <span>{FormatService.clock()}</span>
      <svg
        viewBox="0 0 76 13"
        aria-hidden="true"
        className="h-[13px] w-auto fill-current"
      >
        <rect x="0" y="8" width="3" height="5" rx="1" />
        <rect x="5" y="5.5" width="3" height="7.5" rx="1" />
        <rect x="10" y="3" width="3" height="10" rx="1" />
        <rect x="15" y="0" width="3" height="13" rx="1" />
        <path d="M33 2.6c2.6 0 5 1 6.8 2.7l1.3-1.4A11.7 11.7 0 0 0 33 .700c-3.1 0-6 1.2-8.1 3.2l1.3 1.4A9.8 9.8 0 0 1 33 2.6zm0 4.1c1.5 0 2.9.600 3.9 1.5l1.4-1.4A7.7 7.7 0 0 0 33 4.7c-2.1 0-4 .800-5.3 2.1l1.4 1.4c1-.900 2.4-1.5 3.9-1.5zm0 4c-.700 0-1.4.300-1.9.700L33 13l1.9-1.6c-.500-.400-1.2-.700-1.9-.700z" />
        <rect
          x="47.5"
          y="0.7"
          width="23"
          height="11.6"
          rx="3.4"
          className="fill-none stroke-current opacity-45"
        />
        <rect x="49" y="2.2" width="20" height="8.6" rx="2.2" />
        <rect
          x="72"
          y="4.3"
          width="1.8"
          height="4.4"
          rx="0.9"
          className="opacity-50"
        />
      </svg>
    </div>
  );
}

export default CustomerStatusBar;
