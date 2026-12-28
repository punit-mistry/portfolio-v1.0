import { useEffect, useRef } from 'react';
import { MagneticButton, Arrow, Roll } from '@/components/ui-bits';
import { SculptureSvg } from '@/components/SculptureSvg';
import { TILT_EVENT, TiltButton } from '@/components/TiltButton';
import { FEATURED } from '@/data/projects';
import { SITE } from '@/data/site';
import { AnimatedLink } from '@/lib/navigation';
import { loadGsap } from '@/lib/gsap';
import { useReducedMotion } from '@/lib/prefs';
import { BEATS, cameraOf, computePose, frameBars, mixRect, openAmount, project, smooth, type PoseInput, type Rect } from '@/mark/pose';
import { createSvgPainter } from '@/mark/svg-renderer';
import type { FromWorker, ToWorker } from '@/mark/webgl-worker';

const FIRST = FEATURED[0];

/** One callout per layer of the sculpture. `anchor` picks part, corner, layer. */
const TIERS = [
  { name: 'Interface', tech: 'React, Next.js, Vue.js', anchor: [0, 0, 0] },
  { name: 'Logic', tech: 'TypeScript, Node.js, Express', anchor: [7, 2, 1] },
  { name: 'Data', tech: 'MongoDB, PostgreSQL, Redis', anchor: [7, 1, 2] },
] as const;

function canUseWebgl() {
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  return 'transferControlToOffscreen' in HTMLCanvasElement.prototype
    && matchMedia('(min-width: 900px) and (pointer: fine)').matches
    && (nav.hardwareConcurrency ?? 8) >= 4 && (nav.deviceMemory ?? 8) >= 4 && !nav.connection?.saveData;
}

export function HeroStage() {
  const stage = useRef<HTMLElement>(null);
  const faces = useRef<SVGGElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = stage.current;
    const group = faces.current;
    if (!root || !group) return;
    const $ = <T extends Element = HTMLElement>(s: string) => root.querySelector<T>(s)!;
    const pin = $('.stage-pin');
    const slot = $<SVGSVGElement>('.sculpture');
    const shot = $('.stage-shot');
    const leads = [...root.querySelectorAll<SVGLineElement>('.leads line')];
    const labels = [...root.querySelectorAll<HTMLElement>('.tier')];

    const paintSvg = createSvgPainter(group);
    let worker: Worker | undefined;
    let gl = false; // true once the worker has drawn its first frame
    const send = (m: ToWorker, move: Transferable[] = []) => worker?.postMessage(m, move);
    let ctx: gsap.Context | undefined;
    let dead = false;
    let visible = true;

    const state = { p: 0 };
    const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
    // (hx, hy) is where the mark rests; (cx, cy) is where it is now.
    const view = { w: 1, h: 1, unit: 1, hx: 0, hy: 0, cx: 0, cy: 0 };
    let frame: Rect = { x: 0, y: 0, w: 1, h: 1 };
    let open: Rect = frame;
    let ends: { x: number; y: number }[] = [];

    const measure = () => {
      const pinBox = pin.getBoundingClientRect();
      view.w = pinBox.width;
      view.h = pinBox.height;
      view.unit = slot.clientWidth / 20;
      const rest = getComputedStyle(slot);
      view.hx = parseFloat(rest.left);
      view.hy = parseFloat(rest.top);
      const u = view.unit;
      const portrait = view.w < 768;
      const ratio = portrait ? 390 / 844 : 1.6;
      // Middle beat: a window sitting comfortably inside the viewport.
      const h = portrait ? Math.min(view.h * 0.74, (view.w * 0.72) / ratio) : Math.min(view.h * 0.7, (view.w * 0.68) / ratio);
      const fit = frameBars(h / u);
      const w = (h / u - fit.edge - fit.title) * ratio + fit.edge * 2;
      frame = { x: -w / 2, y: -h / 2 / u, w, h: h / u };
      // Last beat: the same window, large enough that only its content shows.
      const iw = Math.max(view.w, view.h * ratio);
      const oh = iw / ratio / u / 0.936;
      const bars = frameBars(oh);
      const ow = iw / u + bars.edge * 2;
      open = { x: -ow / 2, y: -view.h / 2 / u - bars.title, w: ow, h: oh };
      shot.style.width = `${iw}px`;
      shot.style.height = `${iw / ratio}px`;
      ends = labels.map((l) => {
        const r = l.getBoundingClientRect();
        const right = r.left - pinBox.left > view.w / 2;
        return { x: right ? r.left - pinBox.left - 10 : r.right - pinBox.left + 10, y: r.top - pinBox.top + 12 };
      });
      send({ type: 'size', w: view.w, h: view.h, unit: u, dpr: devicePixelRatio });
    };

    const draw = () => {
      const { p } = state;
      // The mark drifts to centre stage while it opens up.
      const travel = smooth(0.05, 0.3, p);
      view.cx = view.hx + (view.w / 2 - view.hx) * travel;
      view.cy = view.hy + (view.h / 2 - view.hy) * travel;
      const input: PoseInput = { p, frame, open, tx: tilt.x, ty: tilt.y };
      const pose = computePose(input);
      send({ type: 'draw', input, cx: view.cx, cy: view.cy });
      if (!gl) {
        slot.style.transform = `translate(${view.cx - view.hx}px, ${view.cy - view.hy}px)`;
        paintSvg(pose);
      }

      const showShot = p > BEATS.reveal[0];
      shot.style.visibility = showShot ? 'visible' : 'hidden';
      if (showShot) {
        const r = mixRect(frame, open, openAmount(p));
        const { edge, title } = frameBars(r.h);
        const u = view.unit;
        const k = ((r.w - edge * 2) * u) / shot.offsetWidth;
        const cut = Math.max(0, 1 - ((r.h - edge - title) * u) / (shot.offsetHeight * k)) * 100;
        const t = Math.min(1, Math.max(0, (p - BEATS.reveal[0]) / (BEATS.reveal[1] - BEATS.reveal[0])));
        const shut = (1 - (1 - (1 - t) ** 3)) * 50;
        shot.style.transform = `translate(${view.cx + (r.x + edge) * u}px, ${view.cy + (r.y + title) * u}px) scale(${k})`;
        shot.style.clipPath = `inset(${shut}% 0 ${Math.max(cut, shut)}% 0)`;
      }

      if (p > BEATS.explode[0] && p < BEATS.gather[1]) {
        const cam = cameraOf(pose.rx, pose.ry);
        TIERS.forEach(({ anchor: [part, corner, layer] }, i) => {
          const pr = pose.prisms[part * 3 + layer];
          const [x, y] = project(cam, pr.quad[corner][0], pr.quad[corner][1], pr.z0);
          leads[i].setAttribute('x1', String(view.cx + x * view.unit));
          leads[i].setAttribute('y1', String(view.cy + y * view.unit));
          leads[i].setAttribute('x2', String(ends[i].x));
          leads[i].setAttribute('y2', String(ends[i].y));
        });
      }
    };

    let raf = 0;
    const loop = () => {
      raf = 0;
      tilt.x += (tilt.tx - tilt.x) * 0.09;
      tilt.y += (tilt.ty - tilt.y) * 0.09;
      draw();
      if (Math.abs(tilt.tx - tilt.x) + Math.abs(tilt.ty - tilt.y) > 0.002) queue();
    };
    const queue = () => { if (visible && !dead) raf ||= requestAnimationFrame(loop); };

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      tilt.tx = (e.clientX / innerWidth) * 2 - 1;
      tilt.ty = (e.clientY / innerHeight) * 2 - 1;
      queue();
    };
    const onTurn = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      tilt.tx = Math.max(-1, Math.min(1, e.gamma / 30));
      tilt.ty = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
      queue();
    };
    // iOS ignores listeners added before permission, so add it again once allowed.
    const onAllowed = () => {
      removeEventListener('deviceorientation', onTurn);
      addEventListener('deviceorientation', onTurn);
    };
    const size = new ResizeObserver(() => { measure(); queue(); });
    size.observe(pin);
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; queue(); });
    seen.observe(root);
    measure();

    if (reduced) {
      state.p = 0;
      draw();
    } else {
      addEventListener('pointermove', onPointer, { passive: true });
      if (matchMedia('(pointer: coarse)').matches) addEventListener('deviceorientation', onTurn);
      addEventListener(TILT_EVENT, onAllowed);
      loadGsap().then(({ gsap }) => {
        if (dead) return;
        ctx = gsap.context(() => {
          const at = (b: readonly [number, number] | readonly number[]) => ({ start: b[0], dur: b[1] - b[0] });
          const tl = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.5 },
          });
          tl.to(state, { p: 1, duration: 1, onUpdate: queue }, 0)
            .to('.word-a', { xPercent: -14, yPercent: -26, duration: 0.14 }, 0)
            .to('.word-b', { xPercent: 10, yPercent: 14, duration: 0.14 }, 0)
            .to('.word-a', { x: () => -innerWidth, duration: 0.16, ease: 'power2.in' }, 0.1)
            .to('.word-b', { x: () => innerWidth, duration: 0.16, ease: 'power2.in' }, 0.1)
            .to('.hero-foot', { autoAlpha: 0, y: -24, duration: 0.07 }, 0.03)
            .set('.beat-1', { visibility: 'visible' }, 0.22)
            .fromTo('.beat-1 .line > span', { yPercent: 110 }, { yPercent: 0, duration: 0.05, stagger: 0.015, ease: 'power2.out' }, 0.23)
            .fromTo('.tier', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.05, stagger: 0.02 }, 0.24)
            .fromTo('.leads line', { opacity: 0 }, { opacity: 1, duration: 0.04, stagger: 0.02 }, 0.26)
            .to('.tier, .leads line', { autoAlpha: 0, duration: 0.03 }, 0.45)
            .to('.beat-1 .line > span', { yPercent: -120, duration: 0.04, stagger: 0.01, ease: 'power2.in' }, 0.45)
            .set('.beat-1', { visibility: 'hidden' }, 0.51)
            .fromTo('.beat-2', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.05 }, 0.64)
            .to('.beat-2', { autoAlpha: 0, duration: 0.03 }, at(BEATS.open).start)
            .fromTo('.stage-tag', { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.04 }, 0.94);
        }, root);
        queue();
      });
    }

    // The titanium version replaces the SVG once the page is idle.
    let idle = 0;
    const useIdle = 'requestIdleCallback' in window;
    const boot = () => {
      if (dead || !canvas.current) return;
      worker = new Worker(new URL('../mark/webgl-worker.ts', import.meta.url), { type: 'module' });
      const drop = () => { worker?.terminate(); worker = undefined; gl = false; root.dataset.renderer = 'svg'; queue(); };
      worker.onerror = drop;
      worker.onmessage = ({ data }: MessageEvent<FromWorker>) => {
        if (data !== 'ready') return drop(); // no usable GPU: the SVG version stays
        gl = true;
        slot.style.transform = '';
        root.dataset.renderer = 'webgl';
      };
      const surface = canvas.current.transferControlToOffscreen();
      send({ type: 'init', canvas: surface }, [surface]);
      measure();
      draw();
    };
    const schedule = () => { idle = useIdle ? requestIdleCallback(boot, { timeout: 2500 }) : window.setTimeout(boot, 600); };
    if (canUseWebgl()) {
      if (document.readyState === 'complete') schedule();
      else addEventListener('load', schedule, { once: true });
    }

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      if (useIdle) cancelIdleCallback(idle); else clearTimeout(idle);
      removeEventListener('load', schedule);
      removeEventListener('pointermove', onPointer);
      removeEventListener('deviceorientation', onTurn);
      removeEventListener(TILT_EVENT, onAllowed);
      size.disconnect();
      seen.disconnect();
      ctx?.revert();
      worker?.terminate();
      root.dataset.renderer = 'svg';
    };
  }, [reduced]);

  return (
    <section ref={stage} id="hero" className="stage" data-c="HeroStage" data-renderer="svg" aria-label="Introduction">
      <div className="stage-pin">
        <h1>
          <span className="word word-a">Punit</span>{' '}
          <span className="word word-b">Mistry.</span>
        </h1>
        <SculptureSvg id="hero-metal" groupRef={faces} />
        {/* Remounted when motion changes: a canvas can only be handed to a worker once. */}
        <canvas key={String(reduced)} ref={canvas} className="stage-gl" aria-hidden="true" />

        <div className="hero-foot wrap">
          {!reduced && <TiltButton />}
          <p>Full-stack developer building fast, <em>expressive</em> digital products.</p>
          <div className="hero-actions">
            <MagneticButton><AnimatedLink to="/#work" className="btn btn-primary"><Roll>Explore my work</Roll> <Arrow dir="down" /></AnimatedLink></MagneticButton>
            <AnimatedLink to="#contact" className="btn"><Roll>Let’s talk</Roll></AnimatedLink>
            <a href={SITE.resume} className="btn btn-quiet" target="_blank" rel="noopener"><Roll>Résumé (PDF)</Roll></a>
          </div>
        </div>

        <div className="stage-story">
          <p className="beat beat-1"><span className="line"><span>Every product</span></span> <span className="line"><span>starts as <em>parts.</em></span></span></p>
          <p className="beat beat-2">Aligned, they become something people <em>use.</em></p>
          <svg className="leads" aria-hidden="true"><line /><line /><line /></svg>
          <ul className="tiers">
            {TIERS.map((t, i) => <li key={t.name} className={`tier tier-${i}`}><strong>{t.name}</strong><span>{t.tech}</span></li>)}
          </ul>
          <div className="stage-shot" aria-hidden="true">
            <picture>
              <source media="(max-width: 767px)" type="image/avif" srcSet={`/work/${FIRST.slug}/mobile-780.avif`} />
              <source media="(max-width: 767px)" srcSet={`/work/${FIRST.slug}/mobile-780.webp`} />
              <source type="image/avif" srcSet={`/work/${FIRST.slug}/home-1920.avif`} />
              <img src={`/work/${FIRST.slug}/home-1920.webp`} alt="" decoding="async" loading="lazy" fetchPriority="low" />
            </picture>
          </div>
          <p className="stage-tag"><b>{FIRST.name}</b> The first project below. This is the real interface.</p>
        </div>
      </div>
    </section>
  );
}
