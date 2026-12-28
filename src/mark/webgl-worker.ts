// Compiling the titanium shaders can block a thread for a second or more, so
// the WebGL renderer lives here and the page itself never waits for it.
import { computePose, type PoseInput } from './pose';
import { createWebglMark, type WebglMark } from './webgl-renderer';

export type ToWorker =
  | { type: 'init'; canvas: OffscreenCanvas }
  | { type: 'size'; w: number; h: number; unit: number; dpr: number }
  | { type: 'draw'; input: PoseInput; cx: number; cy: number };
export type FromWorker = 'ready' | 'lost' | 'unsupported';

const tell = (m: FromWorker) => postMessage(m);
let mark: WebglMark | null = null;
let size: Extract<ToWorker, { type: 'size' }> | undefined;
let next: Extract<ToWorker, { type: 'draw' }> | undefined;
let frame = 0;

function paint() {
  frame = 0;
  if (!mark || !next) return;
  mark.centre(next.cx, next.cy);
  mark.draw(computePose(next.input));
}

addEventListener('message', async ({ data }: MessageEvent<ToWorker>) => {
  if (data.type === 'size') {
    size = data;
    mark?.resize(data.w, data.h, data.unit, data.dpr);
    paint(); // resizing clears the canvas
  } else if (data.type === 'draw') {
    next = data;
    if (mark) frame ||= requestAnimationFrame(paint);
  } else {
    try {
      mark = await createWebglMark(data.canvas, () => tell('lost'));
    } catch { mark = null; }
    if (!mark) return tell('unsupported');
    if (size) mark.resize(size.w, size.h, size.unit, size.dpr);
    paint();
    tell('ready');
  }
});
