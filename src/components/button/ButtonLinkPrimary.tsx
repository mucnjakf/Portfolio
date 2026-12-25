import PageLink from "../navigation/PageLink.tsx";

// The square stands on the line of the words like a full stop, and blinks when it is pointed at
function ButtonLinkPrimary({ text, href }: { text: string; href: string }) {
  return (
    <PageLink
      href={href}
      className="group inline-flex min-h-12 items-center justify-center gap-[0.42em] border border-ink bg-ink px-[22px] text-base leading-none font-medium tracking-snug text-paper transition-colors hover:bg-paper hover:text-ink active:translate-y-px"
    >
      {text}
      <span
        aria-hidden="true"
        className="size-[0.3em] flex-none translate-y-[0.18em] bg-current group-hover:animate-blink-twice"
      />
    </PageLink>
  );
}

export default ButtonLinkPrimary;
