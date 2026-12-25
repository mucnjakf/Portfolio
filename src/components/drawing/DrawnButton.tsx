// A button on a drawn screen. Pressed, it gives way and turns over like the page's own.
function DrawnButton({
  x,
  y,
  width,
  height,
  text,
  size = 15,
  isPressed,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  text: string;
  size?: number;
  isPressed: boolean;
}) {
  return (
    <g
      className={`origin-center transition-[scale] duration-140 ease-frame [transform-box:fill-box] ${isPressed ? "scale-94" : ""}`}
    >
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        strokeWidth={1.25}
        className={`stroke-ink transition-[fill] duration-180 ${isPressed ? "fill-face" : "fill-ink"}`}
      />
      <text
        x={x + width / 2}
        y={y + height / 2 + size * 0.36}
        fontSize={size}
        textAnchor="middle"
        className={`transition-[fill] duration-180 ${isPressed ? "fill-ink" : "fill-paper"}`}
      >
        {text}
      </text>
    </g>
  );
}

export default DrawnButton;
