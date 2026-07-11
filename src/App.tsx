import { useEffect, useRef, useCallback } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router';
import { HelmetProvider } from 'react-helmet-async';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLowEndDevice } from '@/hooks/use-low-end-device';

import Navigation from '@/sections/Navigation';
import Footer from '@/sections/Footer';
import HomePage from '@/pages/HomePage';
import ProjectPage from '@/pages/ProjectPage';
import ArticlePage from '@/pages/ArticlePage';
import ScrollToTop from '@/components/ScrollToTop';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const location = useLocation();
  const lenisRef = useRef<Lenis | null>(null);
  const { isLowEnd, isMobile } = useLowEndDevice();

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100);
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: isLowEnd ? 0.8 : 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !isMobile && !isLowEnd,
    });

    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  const handleNavigate = useCallback((target: string) => {
    if (!lenisRef.current) return;

    if (target === '#hero') {
      lenisRef.current.scrollTo(0, { duration: 1.5 });
    } else {
      lenisRef.current.scrollTo(target, {
        offset: -72,
        duration: 1.5,
      });
    }
  }, []);

  return (
    <HelmetProvider>
      <div className="relative min-h-screen" style={{ backgroundColor: 'hsl(var(--background))' }}>
        <Navigation onNavigate={handleNavigate} />

        <main id="main-content" role="main" className="relative" style={{ zIndex: 2 }}>
          <Routes>
            <Route path="/" element={<HomePage onNavigate={handleNavigate} />} />
            <Route path="/projects/:slug" element={<ProjectPage />} />
            <Route path="/articles/:slug" element={<ArticlePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Footer onNavigate={handleNavigate} />
        </main>

        <ScrollToTop />
      </div>
    </HelmetProvider>
  );
}
