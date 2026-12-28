import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { useLocation } from 'react-router';
import { PROJECTS } from '@/data/projects';
import { NAV, SECTIONS, SITE, SOCIALS } from '@/data/site';
import { AnimatedLink } from '@/lib/navigation';
import { normalise } from '@/lib/routes';
import { toggleTheme, useTheme } from '@/lib/prefs';
import { Monogram } from './Monogram';
import { Arrow } from './ui-bits';

const linkFor = (hash: string) => (hash === '#articles' ? '/articles' : hash === '#contact' ? '#contact' : `/${hash}`);

export function ThemeButton() {
  const theme = useTheme();
  return (
    <button
      type="button" className="theme-btn" aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
    >
      <span className="theme-dial" aria-hidden="true" />
    </button>
  );
}

export function Nav({ onPalette }: { onPalette: () => void }) {
  const { pathname } = useLocation();
  const path = normalise(pathname);
  // Case studies bring their own colours; at the top the nav sits right on them.
  const tone = PROJECTS.find((p) => path === `/projects/${p.slug}`)?.tone;
  const bar = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  // Scroll state is written straight to the DOM: no React render per frame.
  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    const parts = el.querySelectorAll('.brand [data-part]');
    let last = scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = scrollY;
      if (y < 80) el.dataset.state = 'top';
      else if (Math.abs(y - last) > 6) el.dataset.state = y > last ? 'compact' : 'full';
      last = y;
      const max = document.documentElement.scrollHeight - innerHeight;
      const lit = y < 80 ? -1 : Math.floor((y / max) * 8.02);
      parts.forEach((n, i) => n.classList.toggle('lit', lit < 0 ? i === 6 : i < lit));
    };
    const on = () => { frame ||= requestAnimationFrame(update); };
    update();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(frame); };
  }, [path]);

  const show = () => { menu.current?.showModal(); setOpen(true); };
  const hide = useCallback(() => menu.current?.close(), []);

  return (
    <>
      <header ref={bar} className="nav" data-state="top" style={tone && { '--on-page': tone.fg, '--on-page-quiet': tone.muted } as CSSProperties}>
        <AnimatedLink to="/" className="brand" aria-label="Punit Mistry, home">
          <Monogram />
          <span className="brand-name" aria-hidden="true">Punit Mistry</span>
        </AnimatedLink>
        <nav className="nav-links" aria-label="Main">
          {NAV.map((l) => (
            <AnimatedLink key={l.hash} to={linkFor(l.hash)} className="u-line" aria-current={l.hash === '#articles' && path.startsWith('/articles') ? 'page' : undefined}>
              {l.label}
            </AnimatedLink>
          ))}
        </nav>
        <div className="nav-tools">
          <button type="button" className="kbd-btn" onClick={onPalette} aria-label="Ctrl K, open command palette" aria-keyshortcuts="Control+K Meta+K">
            <kbd>Ctrl K</kbd>
          </button>
          <ThemeButton />
          <button type="button" className="menu-btn" onClick={show} aria-haspopup="dialog" aria-expanded={open}>Menu</button>
        </div>
      </header>

      <dialog ref={menu} className="menu" aria-label="Menu" onClose={() => setOpen(false)}>
        <div className="menu-top">
          <Monogram className="menu-mark" />
          <button type="button" className="menu-btn" onClick={hide}>Close</button>
        </div>
        <nav aria-label="All sections">
          <ol>
            {SECTIONS.map((l, i) => (
              <li key={l.hash} style={{ '--i': i } as React.CSSProperties}>
                <AnimatedLink to={linkFor(l.hash)} onClick={hide}>
                  <span className="menu-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <span className="menu-word">{l.label}</span>
                </AnimatedLink>
              </li>
            ))}
          </ol>
        </nav>
        <div className="menu-foot">
          <a href={`mailto:${SITE.email}`} className="u-line">{SITE.email}</a>
          {SOCIALS.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="u-line">{s.label} <Arrow dir="out" /></a>)}
          <a href={SITE.resume} target="_blank" rel="noopener" className="u-line">Résumé</a>
        </div>
      </dialog>
    </>
  );
}
