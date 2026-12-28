import { useCallback, type AnchorHTMLAttributes, type MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import { useNavigate } from 'react-router';
import { normalise, preload } from './routes';
import { isMotionReduced } from './prefs';

export function scrollToHash(hash: string, smooth = true) {
  const el = document.getElementById(decodeURIComponent(hash.slice(1)));
  if (!el) return false;
  el.scrollIntoView({ behavior: smooth && !isMotionReduced() ? 'smooth' : 'instant' });
  return true;
}

/** Client-side navigation: preload first, then swap inside a view transition. */
export function useGo() {
  const navigate = useNavigate();
  return useCallback(async (to: string) => {
    const url = new URL(to, location.href);
    if (normalise(url.pathname) === normalise(location.pathname)) {
      if (url.hash) {
        history.replaceState(history.state, '', url.hash);
        scrollToHash(url.hash);
      } else scrollTo({ top: 0, behavior: isMotionReduced() ? 'instant' : 'smooth' });
      return;
    }
    try {
      await preload(url.pathname);
    } catch {
      location.assign(url.href); // a stale chunk after a deploy: load the page normally
      return;
    }
    const run = () => flushSync(() => navigate(url.pathname + url.search + url.hash));
    if (document.startViewTransition && !isMotionReduced()) document.startViewTransition(run);
    else run();
  }, [navigate]);
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string };

export function AnimatedLink({ to, onClick, children, ...rest }: LinkProps) {
  const go = useGo();
  const warm = () => { if (!to.startsWith('#')) preload(to.split('#')[0] || '/').catch(() => {}); };
  const click = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    go(to);
  };
  return <a href={to} onClick={click} onPointerEnter={warm} onFocus={warm} {...rest}>{children}</a>;
}
