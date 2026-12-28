import { About } from '@/home/About';
import { Experience } from '@/home/Experience';
import { Faq } from '@/home/Faq';
import { HeroStage } from '@/home/HeroStage';
import { ProjectShowcase } from '@/home/ProjectShowcase';
import { Skills } from '@/home/Skills';
import { Testimonials } from '@/home/Testimonials';
import { Writing } from '@/home/Writing';

export default function HomePage() {
  return (
    <>
      <HeroStage />
      <ProjectShowcase />
      <About />
      <Experience />
      <Skills />
      <Testimonials />
      <Writing />
      <Faq />
    </>
  );
}
