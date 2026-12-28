// A tiny software renderer: projects the prisms, culls, sorts and shades them as
// SVG polygons. It draws the first frame on the server, runs the whole story on
// phones and low-power machines, and takes over if WebGL is unavailable.
import { cameraOf, project, rotate, type Pose, type Prism } from './pose';

export interface Face { points: string; fill: string }

const f = (n: number) => n.toFixed(2);

// Direction towards the key light.
const L = [-0.42, -0.72, 0.55];

function shade(layer: number, n: [number, number, number]) {
  const d = Math.max(0, n[0] * L[0] + n[1] * L[1] + n[2] * L[2]);
  if (layer === 1) {
    const l = 38 + d * 30;
    return `hsl(78 92% ${l.toFixed(1)}%)`;
  }
  // Metal: a dark base, a steep highlight and a cool rim from the right.
  const rim = Math.max(0, n[0]) ** 2 * 13;
  const l = 9 + d ** 1.7 * 66 + rim;
  return `hsl(220 5% ${Math.min(88, l).toFixed(1)}%)`;
}

/** `id` prefixes the metal gradients, so two marks can share a page. */
export function renderFaces(pose: Pose, id: string): Face[] {
  const cam = cameraOf(pose.rx, pose.ry);
  const depth = (pr: Prism) => {
    const x = (pr.quad[0][0] + pr.quad[2][0]) / 2;
    const y = (pr.quad[0][1] + pr.quad[2][1]) / 2;
    return rotate(cam, x, y, (pr.z0 + pr.z1) / 2)[2];
  };
  const sorted = pose.prisms.map((pr) => ({ pr, d: depth(pr) })).sort((a, b) => a.d - b.d);

  const faces: Face[] = [];
  for (const { pr } of sorted) {
    const front = pr.quad.map(([x, y]) => project(cam, x, y, pr.z0));
    const back = pr.quad.map(([x, y]) => project(cam, x, y, pr.z1));
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      const [a, b, c, d] = [front[i], back[i], back[j], front[j]];
      // Signed area of the projected face: skip the ones facing away.
      const area = (b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0]);
      if (area <= 1e-4) continue;
      const dx = pr.quad[j][0] - pr.quad[i][0];
      const dy = pr.quad[j][1] - pr.quad[i][1];
      const len = Math.hypot(dx, dy) || 1;
      const n = rotate(cam, dy / len, -dx / len, 0);
      faces.push({
        points: `${f(a[0])},${f(a[1])} ${f(b[0])},${f(b[1])} ${f(c[0])},${f(c[1])} ${f(d[0])},${f(d[1])}`,
        fill: shade(pr.layer, n),
      });
    }
    faces.push({
      points: front.map((q) => `${f(q[0])},${f(q[1])}`).join(' '),
      fill: pr.layer === 1 ? shade(1, rotate(cam, 0, 0, 1)) : `url(#${id}-${pr.layer === 0 ? 'a' : 'b'})`,
    });
  }
  return faces;
}

/** Solid faces get a hairline of their own colour to close seams; gradients don't need it. */
export const edge = (fill: string) => (fill.startsWith('url') ? 'none' : fill);

/** Imperative painter: reuses polygon nodes so a frame allocates no elements. */
export function createSvgPainter(group: SVGGElement) {
  let live = group.childElementCount;
  const id = group.dataset.metal ?? 'metal';
  return (pose: Pose) => {
    const faces = renderFaces(pose, id);
    for (let i = 0; i < faces.length; i++) {
      let node = group.children[i] as SVGPolygonElement | undefined;
      if (!node) {
        node = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
        group.appendChild(node);
      }
      node.setAttribute('points', faces[i].points);
      node.setAttribute('fill', faces[i].fill);
      node.setAttribute('stroke', edge(faces[i].fill));
    }
    for (let i = faces.length; i < live; i++) group.children[i]?.setAttribute('points', '');
    live = Math.max(faces.length, group.childElementCount);
  };
}
