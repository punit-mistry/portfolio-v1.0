import { FLAT, ACCENT_PART } from '@/mark/geometry';

/** Flat version of the mark. Parts carry `data-part` so callers can light them. */
export function Monogram({ className = '', accent = true }: { className?: string; accent?: boolean }) {
  return (
    <svg className={`mono-mark ${className}`} viewBox="0 0 12.5 7" aria-hidden="true" focusable="false">
      {FLAT.map(({ id, points }, i) => (
        <polygon key={id} points={points} data-part={i} className={accent && i === ACCENT_PART ? 'lit' : undefined} />
      ))}
    </svg>
  );
}
