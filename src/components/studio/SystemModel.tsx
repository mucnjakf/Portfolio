import Laptop from "../devices/Laptop.tsx";
import { useTheme } from "../../hooks/useTheme.ts";

function SystemModel({ name }: { name: string }) {
  const theme = useTheme();

  return (
    <div className="w-full max-w-[max(1130px,min(1360px,(100svh-224px)/0.6))]">
      <Laptop isBare>
        <live-system
          lang="hr"
          role="group"
          aria-label={`Working model of the ${name}`}
          theme={theme}
          className="absolute inset-0 block"
        />
      </Laptop>
      <p className="mt-[clamp(16px,2vw,26px)] text-center text-2xs text-graphite">
        A working model with made-up data.{" "}
        {/* Only where it is large enough to be used */}
        <span className="hidden group-has-data-usable/stage:inline">
          Try it.
        </span>
      </p>
    </div>
  );
}

export default SystemModel;
