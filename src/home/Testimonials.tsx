import { useRef, useState, type PointerEvent } from 'react';
import { Arrow } from '@/components/ui-bits';
import { TESTIMONIALS } from '@/data/testimonials';

const N = TESTIMONIALS.length;

export function Testimonials() {
  const [at, setAt] = useState(0);
  const from = useRef<number | null>(null);
  const move = (d: number) => setAt((i) => (i + d + N) % N);
  const up = (e: PointerEvent) => {
    if (from.current === null) return;
    const d = e.clientX - from.current;
    from.current = null;
    if (Math.abs(d) > 48) move(d < 0 ? 1 : -1);
  };
  return (
    <section id="testimonials" className="quotes" data-c="Testimonials" aria-labelledby="quotes-title" aria-roledescription="carousel">
      <div className="wrap">
        <h2 id="quotes-title" className="quotes-title">What people say</h2>
        <div
          className="quotes-deck" aria-live="polite"
          onPointerDown={(e) => { if (e.pointerType !== 'mouse') from.current = e.clientX; }}
          onPointerUp={up} onPointerCancel={() => { from.current = null; }}
        >
          {TESTIMONIALS.map((t, i) => (
            <figure key={t.name} data-on={i === at || undefined} inert={i !== at}>
              <blockquote><p>“{t.quote}”</p></blockquote>
              <figcaption><strong>{t.name}</strong><span>{t.role}</span></figcaption>
            </figure>
          ))}
        </div>
        <div className="quotes-nav">
          <button type="button" onClick={() => move(-1)} aria-label="Previous testimonial"><Arrow dir="left" /></button>
          <button type="button" onClick={() => move(1)} aria-label="Next testimonial"><Arrow /></button>
          <span>{at + 1} of {N}</span>
        </div>
      </div>
    </section>
  );
}
