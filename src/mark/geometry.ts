// The PM monogram is a kit of eight four-cornered parts.
//
// Every place the mark appears — logo, favicon, hero sculpture, footer — reads
// this file. Because each part always has exactly four corners, the kit can
// morph into anything else built from eight quads. In the hero it becomes a
// browser window: four edges, three controls and an address bar.
//
// Units: the mark is 12.5 x 7. The y axis points down, like the screen.
export type Pt = readonly [number, number];
export type Quad = readonly [Pt, Pt, Pt, Pt]; // TL, TR, BR, BL

export const MARK_W = 12.5;
export const MARK_H = 7;

export const PARTS: readonly { id: string; quad: Quad }[] = [
  { id: 'p-stem', quad: [[0, 0], [1.5, 0], [1.5, 7], [0, 7]] },
  { id: 'p-top', quad: [[1.5, 0], [5, 0], [3.5, 1.5], [1.5, 1.5]] },
  { id: 'p-side', quad: [[3.5, 1.5], [5, 0], [5, 4.5], [3.5, 3]] },
  { id: 'p-base', quad: [[1.5, 3], [3.5, 3], [5, 4.5], [1.5, 4.5]] },
  { id: 'm-left', quad: [[6, 0], [7.5, 0], [7.5, 7], [6, 7]] },
  { id: 'm-fall', quad: [[7.5, 0], [9.25, 2.5], [9.25, 5.1], [7.5, 2.6]] },
  { id: 'm-rise', quad: [[9.25, 2.5], [11, 0], [11, 2.6], [9.25, 5.1]] },
  { id: 'm-right', quad: [[11, 0], [12.5, 0], [12.5, 7], [11, 7]] },
];

/** Index of the part drawn in the accent colour in flat versions of the mark. */
export const ACCENT_PART = 6;

/** Move every edge of a convex, clockwise quad inwards by `d`. */
export function inset(q: Quad, d: number): Quad {
  const lines = q.map((a, i) => {
    const b = q[(i + 1) % 4];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dy) || 1;
    // Clockwise in a y-down space: the inward normal is (-dy, dx).
    return { x: a[0] - (dy / len) * d, y: a[1] + (dx / len) * d, dx, dy };
  });
  return lines.map((l, i) => {
    const k = lines[(i + 3) % 4];
    const det = k.dx * l.dy - k.dy * l.dx;
    if (Math.abs(det) < 1e-9) return [l.x, l.y] as Pt;
    const t = ((l.x - k.x) * l.dy - (l.y - k.y) * l.dx) / det;
    return [k.x + k.dx * t, k.y + k.dy * t] as Pt;
  }) as unknown as Quad;
}

const JOINT = 0.055;

/** Parts centred on the origin, with machined joints between them. */
export const CENTRED: readonly Quad[] = PARTS.map(({ quad }) => {
  const q = inset(quad, JOINT);
  return q.map(([x, y]) => [x - MARK_W / 2, y - MARK_H / 2] as Pt) as unknown as Quad;
});

export const toPoints = (q: Quad) => q.map(([x, y]) => `${+x.toFixed(3)},${+y.toFixed(3)}`).join(' ');

/** Flat polygons for the logo: slightly wider joints so it holds at 24px. */
export const FLAT = PARTS.map(({ id, quad }) => ({ id, points: toPoints(inset(quad, 0.09)) }));
