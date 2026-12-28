// Scroll choreography for the monogram. Pure functions: progress in, prisms out.
// The WebGL and SVG renderers both draw exactly what this returns.
import { CENTRED, type Pt, type Quad } from './geometry';

export interface Rect { x: number; y: number; w: number; h: number }

export interface Prism {
  quad: Quad;
  /** Front and back face depth, in mark units. */
  z0: number;
  z1: number;
  part: number;
  /** 0 front shell, 1 accent core, 2 back shell */
  layer: 0 | 1 | 2;
}

export interface Pose {
  rx: number;
  ry: number;
  prisms: Prism[];
}

export interface PoseInput {
  /** Hero progress 0..1. */
  p: number;
  /** Window frame target, relative to the mark's centre, in mark units. */
  frame: Rect;
  /** Where the frame ends up once it has opened past the viewport. */
  open: Rect;
  /** Pointer or gyroscope tilt, -1..1. */
  tx: number;
  ty: number;
  /** Extra explode amount, used by the footer to reassemble the mark. */
  scatter?: number;
}

export const DEPTH = 1.7; // total thickness at rest
const CORE = 0.13;
/** Camera distance in mark units. */
export const CAMERA = 30;

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * t * (t * (t * 6 - 15) + 10);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const mixRect = (a: Rect, b: Rect, t: number): Rect => ({
  x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), w: mix(a.w, b.w, t), h: mix(a.h, b.h, t),
});
const box = (x: number, y: number, w: number, h: number): Quad => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

/** Story beats, shared with the DOM side of the hero. */
export const BEATS = {
  explode: [0.1, 0.32],
  gather: [0.46, 0.64],
  reveal: [0.6, 0.74],
  open: [0.76, 0.96],
} as const;

export const openAmount = (p: number) => smooth(BEATS.open[0], BEATS.open[1], p);

export function frameBars(h: number) {
  return { edge: Math.max(0.1, h * 0.012), title: Math.max(0.42, h * 0.052) };
}

/** Eight quads that together draw a browser window. Order matches PARTS. */
function windowQuads(r: Rect): Quad[] {
  const { edge, title } = frameBars(r.h);
  const c = title * 0.26;
  const cy = r.y + (title - c) / 2;
  const cx = r.x + title * 0.5;
  const address = Math.min(r.w * 0.42, 9);
  return [
    box(r.x, r.y + title, edge, r.h - title - edge), // left edge
    box(r.x, r.y, r.w, title), // title bar
    box(cx, cy, c, c), // control
    box(r.x, r.y + r.h - edge, r.w, edge), // bottom edge
    box(cx + c * 2.1, cy, c, c), // control
    box(cx + c * 4.2, cy, c, c), // control
    box(r.x + (r.w - address) / 2, r.y + title * 0.28, address, title * 0.44), // address bar
    box(r.x + r.w - edge, r.y + title, edge, r.h - title - edge), // right edge
  ];
}
const RAISED = new Set([2, 4, 5, 6]);

export function computePose({ p, frame, open, tx, ty, scatter = 0 }: PoseInput): Pose {
  const gather = smooth(BEATS.gather[0], BEATS.gather[1], p);
  const target = windowQuads(mixRect(frame, open, openAmount(p)));
  const turn = smooth(0, BEATS.explode[1], p);

  const free = 1 - gather;
  const ry = (mix(-0.5, -0.86, turn) + tx * 0.16) * free;
  const rx = (mix(-0.2, -0.42, turn) + ty * 0.1) * free;

  const prisms: Prism[] = [];
  CENTRED.forEach((home, part) => {
    // Each part leaves and returns slightly after its neighbour.
    const lag = part * 0.008;
    const out = smooth(BEATS.explode[0] + lag, BEATS.explode[1] - 0.05 + lag, p);
    const back = smooth(BEATS.gather[0] + lag, BEATS.gather[1] - 0.06 + lag, p);
    const burst = Math.max(out * (1 - back), scatter);

    const cx = (home[0][0] + home[2][0]) / 2;
    const cy = (home[0][1] + home[2][1]) / 2;
    const dx = cx * 0.16 * burst + Math.sin(part * 2.4) * scatter * 3.2;
    const dy = cy * 0.2 * burst + Math.cos(part * 1.7) * scatter * 3;

    const quad = home.map(([x, y], i) => {
      const t = target[part][i];
      return [mix(x + dx, t[0], back), mix(y + dy, t[1], back)] as Pt;
    }) as unknown as Quad;

    const depth = mix(DEPTH, 0.14, back);
    const core = mix(CORE, 0.02, back);
    const shell = (depth - core) / 2;
    const gap = burst * 2.5;
    const lift = back * (RAISED.has(part) ? 0.06 : 0) + burst * ((part % 3) - 1) * 0.35;
    // Front face rests on z = 0 so the finished window lines up with the DOM.
    const top = lift + gap + mix(depth / 2, 0, back);
    // In the window, the accent layer surfaces on the controls and address bar.
    const mid = lift + mix(core / 2, RAISED.has(part) ? 0.05 : -shell, back);
    const low = lift - gap - mix(core / 2, shell + core, back);
    prisms.push({ quad, z0: top, z1: top - shell, part, layer: 0 });
    prisms.push({ quad, z0: mid, z1: mid - core, part, layer: 1 });
    prisms.push({ quad, z0: low, z1: low - shell, part, layer: 2 });
  });
  return { rx, ry, prisms };
}

export interface Camera { sx: number; cx: number; sy: number; cy: number }
export const cameraOf = (rx: number, ry: number): Camera => ({
  sx: Math.sin(rx), cx: Math.cos(rx), sy: Math.sin(ry), cy: Math.cos(ry),
});

/** Rotate around y, then x. z points towards the viewer. */
export function rotate(c: Camera, x: number, y: number, z: number): [number, number, number] {
  const x1 = x * c.cy + z * c.sy;
  const z1 = -x * c.sy + z * c.cy;
  return [x1, y * c.cx - z1 * c.sx, y * c.sx + z1 * c.cx];
}
export function project(c: Camera, x: number, y: number, z: number): [number, number, number] {
  const [a, b, d] = rotate(c, x, y, z);
  const k = CAMERA / (CAMERA - d);
  return [a * k, b * k, d];
}

/** The hero at rest, used for the server-rendered first frame. */
export const REST: PoseInput = {
  p: 0, tx: 0, ty: 0,
  frame: { x: -8, y: -5, w: 16, h: 10 },
  open: { x: -16, y: -10, w: 32, h: 20 },
};
