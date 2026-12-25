import Logo from "../display/Logo.tsx";
import { useSplash } from "../../hooks/useSplash.ts";
import { DataService } from "../../services/dataService.tsx";

function NavBrand() {
  const { fullName } = DataService.getProfile();
  const splash = useSplash();

  return (
    <a
      href="#top"
      aria-label={`${fullName}, to the top`}
      className="group flex h-full w-fit items-center gap-3 px-pad text-[18px] font-medium tracking-tight whitespace-nowrap focus-visible:-outline-offset-6 max-[21.5rem]:gap-[9px] max-[21.5rem]:text-base"
    >
      <Logo
        id="home-logo"
        className={`h-8 ${splash === "done" ? "" : "invisible"}`}
      />
      {fullName}
    </a>
  );
}

export default NavBrand;
