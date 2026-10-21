export type Point = { x: number; y: number };

export const clamp = (value: number) => Math.max(0, Math.min(1, value));
const distance = (a: Point, b: Point) => Math.hypot(b.x - a.x, b.y - a.y);
export const lengthOf = (points: Point[]) => points.slice(1).reduce((length, point, index) => length + distance(points[index], point), 0);

export function curve(a: Point, b: Point, c: Point, d: Point, steps = 32): Point[] {
  return Array.from({ length: steps + 1 }, (_, index) => {
    const t = index / steps, u = 1 - t;
    return { x: u ** 3 * a.x + 3 * u ** 2 * t * b.x + 3 * u * t ** 2 * c.x + t ** 3 * d.x,
      y: u ** 3 * a.y + 3 * u ** 2 * t * b.y + 3 * u * t ** 2 * c.y + t ** 3 * d.y };
  });
}

export function volute(anchor: Point, radius: number, side: number, winding: number): Point[] {
  const center = { x: anchor.x + side * radius * 1.15, y: anchor.y + radius * .65 };
  const spiral = Array.from({ length: 101 }, (_, index) => {
    const t = index / 100, angle = -Math.PI / 2 + winding * t * Math.PI * 2.65;
    const r = radius * (1 - .94 * t) ** 1.05;
    return { x: center.x + r * Math.cos(angle), y: center.y + r * Math.sin(angle) };
  });
  const tangentLength = distance(spiral[0], spiral[1]);
  const tangent = { x: (spiral[1].x - spiral[0].x) / tangentLength, y: (spiral[1].y - spiral[0].y) / tangentLength };
  return curve(anchor, { x: anchor.x + side * radius * .35, y: anchor.y - radius * .3 },
    { x: spiral[0].x - tangent.x * radius * .45, y: spiral[0].y - tangent.y * radius * .45 }, spiral[0], 20).concat(spiral.slice(1));
}
