import { lazy, Suspense, use, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation, useNavigationType } from 'react-router';
import { CursorLabel } from '@/components/CursorLabel';
import { Ending } from '@/components/Ending';
import { Nav } from '@/components/Nav';
import { scrollToHash } from '@/lib/navigation';
import { isReady, matchRoute, normalise, pageFor, preload } from '@/lib/routes';
import { applyMeta, metaFor } from '@/lib/seo';

const CommandPalette = lazy(() => import('@/components/CommandPalette'));
const UnderHood = lazy(() => import('@/components/UnderHood'));

const waiting = new Map<string, Promise<void>>();
/** Links preload before navigating; back and forward may still need to wait. */
function Page({ path }: { path: string }) {
  if (!isReady(path)) {
    if (!waiting.has(path)) waiting.set(path, preload(path));
    use(waiting.get(path)!);
  }
  const { key, slug } = matchRoute(path);
  const Component = pageFor(key);
  return Component ? <Component key={slug} slug={slug} /> : null;
}

const spots = new Map<string, number>();
const useIsoLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect;

function useScrollMemory() {
  const { key, pathname, hash } = useLocation();
  const type = useNavigationType();
  const first = useRef(true);
  useEffect(() => {
    const save = () => spots.set(key, scrollY);
    addEventListener('scroll', save, { passive: true });
    return () => removeEventListener('scroll', save);
  }, [key]);
  useIsoLayout(() => {
    if (first.current) {
      first.current = false; // the browser places the first page itself
      return;
    }
    if (type === 'POP' && spots.has(key)) scrollTo({ top: spots.get(key), behavior: 'instant' });
    else if (!hash || !scrollToHash(hash, false)) scrollTo({ top: 0, behavior: 'instant' });
    applyMeta(metaFor(pathname));
    // Start keyboard and screen-reader users at the new page, not the old link.
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname]); // hash changes on the same page are handled by the links
}

export default function App() {
  const { pathname } = useLocation();
  const [palette, setPalette] = useState(false);
  const [hood, setHood] = useState(false);
  const [toast, setToast] = useState('');
  useScrollMemory();

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette((v) => !v); }
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, []);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const openPalette = useCallback(() => setPalette(true), []);
  const closeHood = useCallback(() => setHood(false), []);
  const path = normalise(pathname);
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Nav onPalette={openPalette} />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<div className="page-wait" role="status"><span className="sr-only">Loading</span></div>}><Page path={path} /></Suspense>
      </main>
      <Ending key={path} onHood={() => setHood(true)} />
      <CursorLabel />
      <Suspense fallback={null}>
        {palette && <CommandPalette onClose={() => setPalette(false)} onHood={() => setHood(true)} say={setToast} />}
        {hood && <UnderHood onClose={closeHood} />}
      </Suspense>
      <p className="toast" role="status" data-on={toast ? '' : undefined}>{toast}</p>
    </>
  );
}
