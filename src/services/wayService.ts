import type { Point } from "../types/point.ts";

function getLegs(way: Point[]) {
  return way
    .slice(1)
    .map(([x, y], index) => Math.hypot(x - way[index][0], y - way[index][1]));
}

// Places on a line with corners, given by its points
export const WayService = {
  getLength: (way: Point[]) => {
    return getLegs(way).reduce((sum, leg) => sum + leg, 0);
  },

  // The place this far along the line. It stays at the end of it.
  getPlace: (way: Point[], distance: number): Point => {
    const legs = getLegs(way);
    let left = distance;

    for (const [index, leg] of legs.entries()) {
      if (left <= leg && leg > 0) {
        const [from, to] = [way[index], way[index + 1]];
        const part = left / leg;

        return [
          from[0] + (to[0] - from[0]) * part,
          from[1] + (to[1] - from[1]) * part,
        ];
      }

      left -= leg;
    }

    return way.at(-1)!;
  },

  // How far along the line its corners and its end are, 0 to 1
  getTurns: (way: Point[]) => {
    const length = WayService.getLength(way);
    let gone = 0;

    return getLegs(way).map((leg) => (gone += leg) / length);
  },

  getPath: (way: Point[]) => {
    return `M${way.map((point) => point.join(" ")).join("L")}`;
  },
};
