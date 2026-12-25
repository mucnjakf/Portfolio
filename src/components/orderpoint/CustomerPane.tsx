import type { ReactNode } from "react";
import { MdArrowBack } from "react-icons/md";

// One view of the guest's app. The next ones wait on the right, the ones before on the left.
function CustomerPane({
  place,
  title,
  picture,
  backLabel,
  onBack,
  children,
}: {
  place: number;
  title: string;
  picture?: ReactNode;
  backLabel?: string;
  onBack?: () => void;
  children: ReactNode;
}) {
  return (
    <div
      inert={place !== 0}
      className={`absolute inset-0 overflow-hidden bg-app px-3 py-4 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
        place > 0 ? "translate-x-[102%]" : place < 0 ? "-translate-x-[28%]" : ""
      }`}
    >
      <div
        className={`flex items-center gap-[13px] ${onBack ? "pt-0.5 pl-3" : ""}`}
      >
        {onBack && (
          <button
            type="button"
            aria-label={backLabel}
            onClick={onBack}
            className="group text-app-soft transition-colors hover:text-app-ink"
          >
            <MdArrowBack
              size={24}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:-translate-x-[3px]"
            />
          </button>
        )}
        {picture}
        <p className="text-[20px] leading-[1.4] font-medium">{title}</p>
      </div>
      {children}
    </div>
  );
}

export default CustomerPane;
