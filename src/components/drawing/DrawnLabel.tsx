// Words on a chart, a title and a note under it. The lines behind them keep a distance.
function DrawnLabel({
  x,
  y,
  lines: [title, note],
  anchor = "start",
  isNote = false,
}: {
  x: number;
  y: number;
  lines: string[];
  anchor?: "start" | "end";
  isNote?: boolean;
}) {
  return (
    <g
      textAnchor={anchor}
      strokeWidth="7"
      strokeLinejoin="round"
      className="stroke-paper [paint-order:stroke]"
    >
      <text
        x={x}
        y={y}
        className={
          isNote ? "fill-graphite text-2xs font-normal" : "fill-ink text-sm"
        }
      >
        {title}
      </text>
      {note && (
        <text x={x} y={y + 18} className="fill-graphite text-2xs font-normal">
          {note}
        </text>
      )}
    </g>
  );
}

export default DrawnLabel;
