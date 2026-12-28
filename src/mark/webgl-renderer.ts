// Titanium version of the mark. Loaded on demand, only on machines with a real
// GPU. It draws the same pose as the SVG renderer, so swapping is seamless.
import {
  AgXToneMapping, BufferAttribute, BufferGeometry, CanvasTexture, DirectionalLight, DynamicDrawUsage,
  EquirectangularReflectionMapping, Group, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, PCFShadowMap,
  PerspectiveCamera, PMREMGenerator, RepeatWrapping, Scene, SRGBColorSpace, WebGLRenderer,
} from 'three';
import { inset, type Quad } from './geometry';
import { CAMERA, type Pose } from './pose';

const VERTS = 60; // front 6, bevel 24, sides 24, back 6

function brushed() {
  const c = new OffscreenCanvas(256, 256);
  const g = c.getContext('2d')!;
  g.fillStyle = '#8c8c8c';
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1500; i++) {
    const v = 90 + Math.random() * 110;
    g.fillStyle = `rgba(${v},${v},${v},.32)`;
    g.fillRect(Math.random() * 256 - 40, Math.random() * 256, 40 + Math.random() * 220, Math.random() < 0.9 ? 1 : 2);
  }
  const t = new CanvasTexture(c);
  t.wrapS = t.wrapT = RepeatWrapping;
  t.anisotropy = 4;
  return t;
}

/**
 * A photo studio painted as a panorama: dark room, soft boxes where the faces
 * of the mark will reflect them, and a low lime card. x is the compass angle
 * (0.75 is behind the camera, 0 and 1 are to the left), y runs top to bottom.
 */
function studio() {
  const c = new OffscreenCanvas(1024, 512);
  const g = c.getContext('2d')!;
  g.fillStyle = '#0c0d0f';
  g.fillRect(0, 0, 1024, 512);
  const box = (x: number, y: number, w: number, h: number, color: string, blur: number) => {
    g.filter = `blur(${blur}px)`;
    g.fillStyle = color;
    // Draw three times so soft edges carry across the seam of the panorama.
    for (const o of [-1, 0, 1]) g.fillRect((x + o) * 1024, y * 512, w * 1024, h * 512);
  };
  box(0, 0, 1, 0.2, '#b9bec6', 26); // ceiling bounce
  box(0, 0.3, 1, 0.12, '#dfe3e8', 14); // overhead boxes, for the top faces
  box(0, 0.44, 1, 0.34, '#565b63', 16); // wall fill
  // Alternating strips: flat faces reflect a narrow slice of the room, so any
  // angle catches one bright edge and one dark one, and turning sweeps them.
  for (let i = 0; i < 10; i++) {
    box(i / 10, 0.44, 0.022, 0.36, '#ffffff', 7);
    box(i / 10 + 0.05, 0.42, 0.03, 0.4, '#131417', 9);
  }
  box(0.5, 0.86, 0.3, 0.08, '#c6ff47', 14); // lime card, on the floor
  const tex = new CanvasTexture(c);
  tex.mapping = EquirectangularReflectionMapping;
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

function write(pos: Float32Array, nor: Float32Array, uv: Float32Array, quad: Quad, z0: number, z1: number) {
  let v = 0;
  const w = Math.hypot(quad[1][0] - quad[0][0], quad[1][1] - quad[0][1]);
  const h = Math.hypot(quad[3][0] - quad[0][0], quad[3][1] - quad[0][1]);
  const b = Math.min(0.07, Math.abs(z0 - z1) * 0.35, w * 0.2, h * 0.2);
  const inner = inset(quad, b);
  const tri = (a: number[], c: number[], d: number[]) => {
    const ux = c[0] - a[0], uy = c[1] - a[1], uz = c[2] - a[2];
    const wx = d[0] - a[0], wy = d[1] - a[1], wz = d[2] - a[2];
    let nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx;
    const l = Math.hypot(nx, ny, nz) || 1;
    nx /= l; ny /= l; nz /= l;
    for (const q of [a, c, d]) {
      pos.set(q, v * 3);
      nor[v * 3] = nx; nor[v * 3 + 1] = ny; nor[v * 3 + 2] = nz;
      const flat = Math.abs(nz) > 0.5;
      uv[v * 2] = (flat ? q[0] : q[2] + q[0]) * 0.16;
      uv[v * 2 + 1] = q[1] * 0.16;
      v++;
    }
  };
  // y flips here: the pose is y-down, three.js is y-up.
  const at = (q: Quad, i: number, z: number) => [q[i][0], -q[i][1], z];
  const face = (a: number[], c: number[], d: number[], e: number[]) => { tri(a, c, d); tri(a, d, e); };
  face(at(inner, 3, z0), at(inner, 2, z0), at(inner, 1, z0), at(inner, 0, z0));
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    face(at(inner, i, z0), at(inner, j, z0), at(quad, j, z0 - b), at(quad, i, z0 - b));
    face(at(quad, i, z0 - b), at(quad, j, z0 - b), at(quad, j, z1), at(quad, i, z1));
  }
  face(at(quad, 0, z1), at(quad, 1, z1), at(quad, 2, z1), at(quad, 3, z1));
}

export interface WebglMark {
  draw: (pose: Pose) => void;
  resize: (w: number, h: number, unit: number, dpr: number) => void;
  /** Put the mark's optical centre at this pixel. */
  centre: (cx: number, cy: number) => void;
}

/** Runs in webgl-worker.ts. Resolves once every shader is compiled, or to null without a real GPU. */
export async function createWebglMark(canvas: OffscreenCanvas, onLost: () => void): Promise<WebglMark | null> {
  const context = canvas.getContext('webgl2', {
    alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'high-performance',
    // Refuse software rasterisers: the SVG renderer is faster there.
    failIfMajorPerformanceCaveat: true,
  });
  if (!context) return null;
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.debug.checkShaderErrors = import.meta.env.DEV; // the check waits for the GPU
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = AgXToneMapping;
  renderer.toneMappingExposure = 1.25;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  const room = studio();
  const pmrem = new PMREMGenerator(renderer);
  const env = pmrem.fromEquirectangular(room);
  pmrem.dispose();
  room.dispose();
  scene.environment = env.texture;
  scene.environmentIntensity = 1.7;

  const camera = new PerspectiveCamera(30, 1, 1, 200);
  camera.position.z = CAMERA;

  const key = new DirectionalLight(0xffffff, 2.2);
  key.position.set(-9, 14, 18);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: 1, far: 60 });
  key.shadow.radius = 5;
  key.shadow.bias = -0.0015;
  scene.add(key);

  const grain = brushed();
  const titanium = new MeshPhysicalMaterial({
    color: 0xc3c6cb, metalness: 1, roughness: 0.36, roughnessMap: grain, bumpMap: grain, bumpScale: 0.25,
    anisotropy: 0.55, envMapIntensity: 1.15,
  });
  const graphite = new MeshPhysicalMaterial({
    color: 0x6d7178, metalness: 1, roughness: 0.42, roughnessMap: grain, envMapIntensity: 1.05,
  });
  // Unlit and outside tone mapping, so the accent is the exact brand colour.
  const lime = new MeshBasicMaterial({ color: 0xc6ff47, toneMapped: false });
  const materials = [titanium, lime, graphite];

  // Rotation order matches rotate() in pose.ts: y first, then x.
  const outer = new Group();
  const inner = new Group();
  outer.add(inner);
  scene.add(outer);

  const meshes = Array.from({ length: 24 }, (_, i) => {
    const geo = new BufferGeometry();
    for (const [name, size] of [['position', 3], ['normal', 3], ['uv', 2]] as const) {
      const attr = new BufferAttribute(new Float32Array(VERTS * size), size);
      attr.setUsage(DynamicDrawUsage);
      geo.setAttribute(name, attr);
    }
    const mesh = new Mesh(geo, materials[i % 3]);
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    inner.add(mesh);
    return mesh;
  });

  let size = { w: 1, h: 1 };
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); onLost(); });

  const mark: WebglMark = {
    draw(pose) {
      outer.rotation.x = -pose.rx; // y-down to y-up
      inner.rotation.y = pose.ry;
      pose.prisms.forEach((pr, i) => {
        const a = meshes[i].geometry.attributes;
        write(a.position.array as Float32Array, a.normal.array as Float32Array, a.uv.array as Float32Array, pr.quad, pr.z0, pr.z1);
        a.position.needsUpdate = a.normal.needsUpdate = a.uv.needsUpdate = true;
      });
      renderer.render(scene, camera);
    },
    resize(w, h, unit, dpr) {
      size = { w, h };
      renderer.setPixelRatio(Math.min(dpr, w * h > 2.2e6 ? 1.25 : 1.75));
      renderer.setSize(w, h, false);
      camera.fov = (2 * Math.atan(h / 2 / unit / CAMERA) * 180) / Math.PI;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    },
    centre(cx, cy) {
      // Shifting the view instead of the mark keeps perspective identical to
      // the SVG version, wherever the mark sits on screen.
      camera.setViewOffset(size.w, size.h, size.w / 2 - cx, size.h / 2 - cy, size.w, size.h);
    },
  };
  // Everything is freed when the page terminates the worker.
  await renderer.compileAsync(scene, camera);
  return mark;
}
