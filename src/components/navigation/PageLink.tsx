import type { ComponentProps } from "react";

// Everything that leaves the page, the resume included, opens in a new tab
function PageLink({ href = "", ...props }: ComponentProps<"a">) {
  const isAway = !/^(#|mailto:|tel:)/.test(href);

  return (
    <a
      href={href}
      target={isAway ? "_blank" : undefined}
      rel={isAway ? "noreferrer" : undefined}
      {...props}
    />
  );
}

export default PageLink;
