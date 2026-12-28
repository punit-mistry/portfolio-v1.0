import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useGsap, type GsapKit } from '@/lib/gsap';

export function Arrow({ dir = 'right' }: { dir?: 'right' | 'out' | 'up' | 'down' | 'left' }) {
  const turn = { right: 0, out: -45, up: -90, down: 90, left: 180 }[dir];
  return (
    <svg className="arrow" viewBox="0 0 16 16" width="1em" height="1em" aria-hidden="true" style={{ rotate: `${turn}deg` }}>
      <path d="M1.5 8h12M8.5 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

/** Label that rolls to a copy of itself on hover. */
export const Roll = ({ children }: { children: string }) => (
  <span className="roll"><span data-text={children}>{children}</span></span>
);

/** Pulls its child gently towards a fine pointer. */
export function MagneticButton({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const move = (e: PointerEvent) => {
      if (document.documentElement.classList.contains('still')) return;
      const r = el.getBoundingClientRect();
      el.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.22}px ${(e.clientY - r.top - r.height / 2) * 0.3}px`;
    };
    const leave = () => { el.style.translate = ''; };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
  }, []);
  return <span ref={ref} className="magnetic">{children}</span>;
}

const revealSetup = ({ gsap }: GsapKit, root: HTMLElement) => {
  // Only hide what is still below the fold, so nothing visible ever blinks.
  if (root.getBoundingClientRect().top < innerHeight * 0.95) return;
  gsap.from(root.querySelectorAll('.line > span'), {
    yPercent: 110, duration: 1, ease: 'power4.out', stagger: 0.09,
    scrollTrigger: { trigger: root, start: 'top 86%' },
  });
};

/** Headline whose lines rise out of a mask. Each child string is one line. */
export function TextReveal({ as: Tag = 'h2', lines, className = '', id }: { as?: 'h1' | 'h2' | 'p'; lines: ReactNode[]; className?: string; id?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useGsap(ref, revealSetup);
  return (
    <Tag ref={ref} id={id} className={`text-reveal ${className}`}>
      {lines.map((l, i) => <span className="line" key={i}><span>{l}{i < lines.length - 1 ? ' ' : ''}</span></span>)}
    </Tag>
  );
}

const maskSetup = ({ gsap }: GsapKit, root: HTMLElement) => {
  const img = root.querySelector('img');
  if (root.getBoundingClientRect().top >= innerHeight * 0.95) {
    gsap.fromTo(root, { clipPath: 'inset(18% 9% 18% 9%)' }, {
      clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: root, start: 'top 95%', end: 'top 35%', scrub: 0.4 },
    });
  }
  if (img) gsap.fromTo(img, { scale: 1.1, yPercent: -3 }, { scale: 1.02, yPercent: 3, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } });
};

/** Media that opens from a mask and drifts slightly slower than the page. */
export function MaskReveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGsap(ref, maskSetup);
  return <div ref={ref} className={`mask-reveal ${className}`}>{children}</div>;
}

export function CopyButton({ text, label, done = 'Copied', className = '' }: { text: string; label: string; done?: string; className?: string }) {
  const [state, setState] = useState<'idle' | 'ok' | 'fail'>('idle');
  useEffect(() => {
    if (state === 'idle') return;
    const t = setTimeout(() => setState('idle'), 2200);
    return () => clearTimeout(t);
  }, [state]);
  const copy = () => navigator.clipboard.writeText(text).then(() => setState('ok'), () => setState('fail'));
  return (
    <button type="button" className={`copy ${className}`} data-state={state} onClick={copy}>
      <span aria-live="polite">{state === 'ok' ? done : state === 'fail' ? 'Copy failed. Select it instead' : label}</span>
    </button>
  );
}
