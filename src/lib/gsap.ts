// GSAP is loaded after hydration so it never delays the first paint. useGsap
// scopes every tween to an element and reverts all of it on unmount, or when
// the visitor turns motion off.
import { useEffect, type RefObject } from 'react';
import type { gsap as Gsap } from 'gsap';
import type { ScrollTrigger as ST } from 'gsap/ScrollTrigger';
import { useReducedMotion } from './prefs';

export interface GsapKit { gsap: typeof Gsap; ScrollTrigger: typeof ST }
let kit: Promise<GsapKit> | undefined;

export const loadGsap = () =>
  (kit ??= Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([g, s]) => {
    g.gsap.registerPlugin(s.ScrollTrigger);
    // Mobile address bars resize the viewport constantly; ignore that.
    s.ScrollTrigger.config({ ignoreMobileResize: true });
    return { gsap: g.gsap, ScrollTrigger: s.ScrollTrigger };
  }));

type Setup = (kit: GsapKit, root: HTMLElement) => void | (() => void);

/** `setup` must be stable (module scope or useCallback). */
export function useGsap(ref: RefObject<HTMLElement | null>, setup: Setup) {
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    let ctx: gsap.Context | undefined;
    let dead = false;
    loadGsap().then((k) => {
      if (dead || !ref.current) return;
      const root = ref.current;
      ctx = k.gsap.context(() => setup(k, root), root);
    });
    return () => { dead = true; ctx?.revert(); };
  }, [ref, setup, reduced]);
}
