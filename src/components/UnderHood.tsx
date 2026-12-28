import { useEffect, useRef, useState } from 'react';
import { loadGsap } from '@/lib/gsap';
import { useReducedMotion } from '@/lib/prefs';

interface Spec { x: number; y: number; w: number; h: number; label: string }
type Layer = 'grid' | 'parts' | 'type';

/** The page, explaining itself: layout grid, component edges, type specs and
 *  live animation numbers. Everything shown is measured, not written down. */
export default function UnderHood({ onClose }: { onClose: () => void }) {
  const [on, setOn] = useState<Record<Layer, boolean>>({ grid: true, parts: true, type: false });
  const [specs, setSpecs] = useState<Spec[]>([]);
  const [stats, setStats] = useState({ fps: 0, triggers: 0, active: 0, renderer: '', view: '' });
  const reduced = useReducedMotion();
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    close.current?.focus();
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [onClose]);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const out: Spec[] = [];
      const add = (el: Element, label: string) => {
        const r = el.getBoundingClientRect();
        if (r.width && r.bottom > 0 && r.top < innerHeight) out.push({ x: r.left, y: r.top, w: r.width, h: r.height, label });
      };
      if (on.parts) document.querySelectorAll('[data-c]').forEach((el) => add(el, `<${el.getAttribute('data-c')}>`));
      if (on.type) {
        document.querySelectorAll('main h1, main h2, main h3, .ending h2').forEach((el) => {
          const s = getComputedStyle(el);
          add(el, `${s.fontFamily.split(',')[0].replace(/["']/g, '')} ${Math.round(parseFloat(s.fontSize))}/${Math.round(parseFloat(s.lineHeight))} · ${s.fontWeight}`);
        });
      }
      setSpecs(out);
    };
    const queue = () => { frame ||= requestAnimationFrame(measure); };
    queue();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    return () => { cancelAnimationFrame(frame); removeEventListener('scroll', queue); removeEventListener('resize', queue); };
  }, [on]);

  useEffect(() => {
    let raf = 0;
    let frames = 0;
    let since = performance.now();
    let st: Awaited<ReturnType<typeof loadGsap>>['ScrollTrigger'] | undefined;
    if (!reduced) loadGsap().then((k) => { st = k.ScrollTrigger; });
    const tick = (now: number) => {
      frames++;
      if (now - since > 500) {
        const all = st?.getAll() ?? [];
        setStats({
          fps: Math.round((frames * 1000) / (now - since)), triggers: all.length, active: all.filter((t) => t.isActive).length,
          renderer: document.querySelector<HTMLElement>('.stage')?.dataset.renderer ?? 'none on this page', view: `${innerWidth} × ${innerHeight}`,
        });
        frames = 0;
        since = now;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  const flip = (k: Layer) => () => setOn((s) => ({ ...s, [k]: !s[k] }));
  return (
    <div className="hood">
      <div className="hood-view" aria-hidden="true">
        {on.grid && <div className="hood-grid wrap">{Array.from({ length: 12 }, (_, i) => <i key={i}>{i + 1}</i>)}</div>}
        {specs.map((s, i) => <div key={i} className="hood-box" style={{ transform: `translate(${s.x}px, ${s.y}px)`, width: s.w, height: s.h }}><span>{s.label}</span></div>)}
      </div>
      <section className="hood-panel" aria-label="Under the hood">
        <header><h2>Under the hood</h2><button ref={close} type="button" onClick={onClose}>Close</button></header>
        <div className="hood-switches">
          {([['grid', 'Layout grid'], ['parts', 'Component edges'], ['type', 'Type specs']] as const).map(([k, l]) => (
            <button key={k} type="button" aria-pressed={on[k]} onClick={flip(k)}>{l}</button>
          ))}
        </div>
        <dl>
          <div><dt>Viewport</dt><dd>{stats.view}</dd></div>
          <div><dt>Frames per second</dt><dd>{stats.fps || '…'}</dd></div>
          <div><dt>Scroll triggers</dt><dd>{reduced ? 'motion is off' : `${stats.active} active of ${stats.triggers}`}</dd></div>
          <div><dt>Sculpture</dt><dd>{stats.renderer}</dd></div>
        </dl>
        <p>The monogram is eight four-cornered parts. The same coordinates draw the logo, the 3D sculpture and the browser window it turns into.</p>
      </section>
    </div>
  );
}
