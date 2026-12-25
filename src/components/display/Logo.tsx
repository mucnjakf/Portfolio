// One line writes mf. The second arch of the m is also the bar of the f.
const Strokes = [
  "M6.5 25V13",
  "M6.5 18.2C6.5 15.9 8 14.5 10 14.5S13.5 15.9 13.5 18.2V25",
  "M13.5 18.2C13.5 15.9 15 14.5 17 14.5H27",
  "M27 8.5H24.1C21.9 8.5 20.5 10 20.5 12.3V25",
];

// In a link or button, a "group", it writes itself once more when it is pointed at
function Logo({ id, className = "" }: { id?: string; className?: string }) {
  return (
    <svg
      id={id}
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={`block flex-none fill-none stroke-paper stroke-3 ${className}`}
    >
      <path d="M0 0H32V32H0Z" className="fill-ink stroke-none" />
      {Strokes.map((stroke, index) => (
        <path
          key={stroke}
          d={stroke}
          pathLength={1}
          strokeLinejoin="round"
          style={{ animationDelay: `${index * 120}ms` }}
          className="group-hover:animate-write group-hover:[stroke-dasharray:1_2]"
        />
      ))}
    </svg>
  );
}

export default Logo;
