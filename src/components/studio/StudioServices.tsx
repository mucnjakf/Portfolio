import { useRef } from "react";
import FoldButton from "../button/FoldButton.tsx";
import ServiceStage from "../services/ServiceStage.tsx";
import { useFold } from "../../hooks/useFold.ts";
import { useMediaQuery } from "../../hooks/useMediaQuery.ts";
import type { StudioService } from "../../types/studioService.ts";

// The services next to each other. Phones have no room for that, so there one is open at a time.
function StudioServices({ services }: { services: StudioService[] }) {
  const list = useRef<HTMLDivElement>(null);
  const isRow = useMediaQuery("(min-width: 40rem)");
  const isWide = useMediaQuery("(min-width: 60rem)");
  const { open, fold } = useFold(list);
  const columns = isWide ? services.length : 2;

  return (
    <div ref={list} className="cells sm:grid-cols-2 lg:grid-cols-4">
      {services.map((service, index) => {
        const isOpen = isRow || index === open;

        return (
          <div
            key={service.id}
            className="cell grid content-start sm:grid-rows-[auto_auto_1fr]"
          >
            <h4
              className={`text-lg font-medium sm:order-1 sm:px-pad sm:pt-6 lg:px-[clamp(16px,1.7vw,28px)] ${index === 0 ? "lg:pl-pad" : ""}`}
            >
              {isRow ? (
                service.title
              ) : (
                <FoldButton
                  partId={`service-${service.id}`}
                  isOpen={isOpen}
                  onPress={() => fold(index, !isOpen)}
                >
                  {service.title}
                </FoldButton>
              )}
            </h4>

            {isOpen && (
              <ServiceStage
                id={service.id}
                delay={isRow ? (index % columns) * 0.7 : 0}
              />
            )}

            <p
              id={`service-${service.id}`}
              hidden={!isOpen}
              className={`max-w-[54ch] px-pad text-base text-soft max-sm:pt-5 max-sm:pb-7 sm:order-2 sm:pt-2.5 sm:pb-pad lg:px-[clamp(16px,1.7vw,28px)] ${index === 0 ? "lg:pl-pad" : ""}`}
            >
              {service.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default StudioServices;
