function DrawnBox({
  x,
  y,
  width,
  height,
  className = "fill-face stroke-edge",
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  className?: string;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      strokeWidth={1.25}
      className={`transition-[fill,stroke] duration-180 group-data-lit/part:fill-ink group-data-lit/part:stroke-ink ${className}`}
    />
  );
}

export default DrawnBox;
