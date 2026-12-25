import PageLink from "../navigation/PageLink.tsx";

function ButtonLinkSecondary({ text, href }: { text: string; href: string }) {
  return (
    <PageLink
      href={href}
      className="inline-flex min-h-12 items-center justify-center border border-edge bg-paper px-[22px] text-base leading-none font-medium tracking-snug text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper active:translate-y-px"
    >
      {text}
    </PageLink>
  );
}

export default ButtonLinkSecondary;
