const Name =
  "M12 47C16 36 20 36 19 45S24 38 27 43S31 48 35 42S43 40 41 46S50 44 56 42";

// A small certificate. The pen goes over the name, then the seal comes down. In a link, a "group",
// that happens again when it is pointed at.
function CertificateDrawing({ isSigned }: { isSigned: boolean }) {
  return (
    <svg
      viewBox="0 0 96 64"
      width="96"
      height="64"
      strokeWidth="1.25"
      aria-hidden="true"
      className="mb-5 overflow-visible fill-none stroke-edge"
    >
      <path
        d="M0.5 0.5H95.5V63.5H0.5Z"
        className="fill-face transition-[stroke] group-hover:stroke-ink group-focus-visible:stroke-ink"
      />
      <path d="M12 14H52" strokeWidth="5" className="stroke-graphite" />
      <path
        d="M12 24H84M12 31H66M12 53H58"
        strokeWidth="2.5"
        className="stroke-rule"
      />

      <path d={Name} strokeWidth="1.5" strokeLinejoin="round" />
      <path
        d={Name}
        pathLength={1}
        strokeWidth="2"
        strokeLinejoin="round"
        strokeDasharray="1 2"
        className={`stroke-ink transition-[stroke-dashoffset] group-hover:animate-sign group-hover:[stroke-dashoffset:0] group-focus-visible:animate-sign group-focus-visible:[stroke-dashoffset:0] ${
          isSigned
            ? "duration-520 ease-frame [stroke-dashoffset:0]"
            : "[stroke-dashoffset:1]"
        }`}
      />

      <path d="M68 38H84V54H68Z" className="fill-face" />
      <g
        className={`origin-[76px_46px] transition-[opacity,scale] group-hover:scale-100 group-hover:animate-stamp group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:animate-stamp group-focus-visible:opacity-100 ${
          isSigned
            ? "delay-380 duration-200 ease-frame"
            : "scale-170 opacity-0 delay-0"
        }`}
      >
        <path d="M68 38H84V54H68Z" className="fill-ink stroke-ink" />
        <path
          d="M72 46.5L75 49.5L80.5 43"
          strokeWidth="2"
          className="stroke-paper"
        />
      </g>
    </svg>
  );
}

export default CertificateDrawing;
