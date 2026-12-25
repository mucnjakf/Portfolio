function DrawnLine({
  d,
  isStrong = false,
  className = "",
}: {
  d: string;
  isStrong?: boolean;
  className?: string;
}) {
  return (
    <path
      d={d}
      strokeWidth={1.25}
      className={`fill-none ${isStrong ? "stroke-ink" : "stroke-edge"} ${className}`}
    />
  );
}

export default DrawnLine;
