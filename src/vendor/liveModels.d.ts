import type { DetailedHTMLProps, HTMLAttributes } from "react";

type LiveModelAttributes = DetailedHTMLProps<
  HTMLAttributes<HTMLElement>,
  HTMLElement
> & {
  theme?: string;
  view?: string;
  /* Shows one picture, and does nothing by itself */
  still?: boolean;
  onthemechange?: (event: CustomEvent<string>) => void;
};

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "live-system": LiveModelAttributes;
      "live-phone": LiveModelAttributes;
    }
  }
}
