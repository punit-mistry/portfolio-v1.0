import { useEffect, useRef } from 'react';

/** Small label that follows the pointer over [data-cursor] elements. The native
 *  cursor stays visible, and touch devices never see this. */
export function CursorLabel() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const move = (e: PointerEvent) => {
      const text = (e.target as Element).closest?.('[data-cursor]')?.getAttribute('data-cursor');
      el.toggleAttribute('data-on', !!text);
      if (!text) return;
      if (el.textContent !== text) el.textContent = text;
      el.style.transform = `translate(${e.clientX + 18}px, ${e.clientY + 18}px)`;
    };
    const hide = () => el.removeAttribute('data-on');
    addEventListener('pointermove', move, { passive: true });
    addEventListener('scroll', hide, { passive: true });
    return () => { removeEventListener('pointermove', move); removeEventListener('scroll', hide); };
  }, []);
  return <div ref={ref} className="cursor-label" aria-hidden="true" />;
}
