import { useLowEndDevice } from '@/hooks/use-low-end-device';

import Hero from '@/sections/Hero';
import About from '@/sections/About';
import Skills from '@/sections/Skills';
import Work from '@/sections/Work';
import Testimonials from '@/sections/Testimonials';
import Blog from '@/sections/Blog';
import FAQ from '@/sections/FAQ';
import Contact from '@/sections/Contact';
import SVGScrollPath from '@/components/SVGScrollPath';

interface HomePageProps {
  onNavigate: (target: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const { isMobile } = useLowEndDevice();

  return (
    <>
      {!isMobile && (
        <>
          <div className="fixed top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full opacity-20 pointer-events-none" style={{ background: 'radial-gradient(circle, hsl(var(--accent-2)) 0%, transparent 70%)' }} />
          <div className="fixed top-[40%] right-[-15%] w-[400px] h-[400px] rounded-full opacity-10 pointer-events-none" style={{ background: 'radial-gradient(circle, hsl(var(--primary)) 0%, transparent 70%)' }} />
          <div className="fixed bottom-[-10%] left-[30%] w-[600px] h-[600px] rounded-full opacity-10 pointer-events-none" style={{ background: 'radial-gradient(circle, hsl(var(--accent-2)) 0%, transparent 70%)' }} />
        </>
      )}

      {!isMobile && (
        <div
          className="absolute top-0 left-0 w-full pointer-events-none"
          style={{ height: '100%', zIndex: 1 }}
        >
          <SVGScrollPath />
        </div>
      )}

      <Hero onNavigate={onNavigate} />
      <About />
      <Skills />
      <Work />
      <Testimonials />
      <Blog />
      <FAQ />
      <Contact />
    </>
  );
}
