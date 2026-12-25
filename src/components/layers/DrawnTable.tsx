import type { ReactNode } from "react";
import DrawnBox from "../drawing/DrawnBox.tsx";
import DrawnLine from "../drawing/DrawnLine.tsx";
import DrawnText from "../drawing/DrawnText.tsx";

const Head = 30;
const Row = 23;

// A table of the database. Its rows are bars, as wide as the parts of their columns say. The last
// row is new, and comes with the order.
function DrawnTable({
  x,
  y,
  name,
  columns,
  rows,
  isWritten,
  children,
}: {
  x: number;
  y: number;
  name: string;
  columns: number[];
  rows: number[][];
  isWritten: boolean;
  children: ReactNode;
}) {
  const width = columns.reduce((sum, column) => sum + column);
  const tops = [...rows, 0].map((_, index) => y + Head + index * Row);

  return (
    <g>
      <DrawnBox x={x} y={y} width={width} height={Head + tops.length * Row} />
      <DrawnText x={x + 12} y={y + 21}>
        {name}
      </DrawnText>
      <DrawnLine d={tops.map((top) => `M${x} ${top}h${width}`).join("")} />

      {rows.map((parts, row) =>
        parts.map((part, column) => (
          <rect
            key={`${row} ${column}`}
            x={x + columns.slice(0, column).reduce((a, b) => a + b, 0) + 12}
            y={tops[row] + 8}
            width={(columns[column] - 24) * part}
            height={7}
            className={column ? "fill-rule" : "fill-edge"}
          />
        )),
      )}

      <g
        className={`transition-opacity duration-180 ${isWritten ? "" : "opacity-0"}`}
      >
        <rect
          x={x}
          y={tops.at(-1)}
          width={width}
          height={Row}
          className="fill-ink"
        />
        {children}
      </g>
    </g>
  );
}

export default DrawnTable;
