// Where a line meets a box
function DrawnPort({
  x,
  y,
  size = 8,
  className = "fill-ink",
}: {
  x: number;
  y: number;
  size?: number;
  className?: string;
}) {
  return (
    <rect
      x={x - size / 2}
      y={y - size / 2}
      width={size}
      height={size}
      className={className}
    />
  );
}

export default DrawnPort;
