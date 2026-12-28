import { useRef } from 'react';
import { useGsap, type GsapKit } from '@/lib/gsap';
import { AnimatedLink } from '@/lib/navigation';

const STORY = 'I’m Punit, a full-stack developer from Navi Mumbai. I spend most days on software that people keep open from nine to six: dashboards, dense tables, internal tools. Nobody writes home about a table. They do notice when two thousand rows scroll without a stutter, and that is the part of the job I like best.';

const setup = ({ gsap, ScrollTrigger }: GsapKit, root: HTMLElement) => {
  // Classes rather than tweened colours, so a theme switch mid-scroll stays correct.
  const words = gsap.utils.toArray<HTMLElement>('.w', root);
  const light = (progress: number) => words.forEach((w, i) => w.classList.toggle('dim', i >= progress * words.length));
  light(0);
  ScrollTrigger.create({
    trigger: root, start: 'top 72%', end: 'bottom 58%',
    onUpdate: (t) => light(t.progress), onRefresh: (t) => light(t.progress),
  });
  return () => light(1);
};

export function About() {
  const story = useRef<HTMLParagraphElement>(null);
  useGsap(story, setup);
  return (
    <section id="about" className="about wrap" data-c="About" aria-labelledby="about-title">
      <h2 id="about-title" className="sr-only">About</h2>
      <p ref={story} className="about-story">
        {STORY.split(' ').map((w, i) => <span key={i}><span className="w">{w}</span> </span>)}
      </p>
      <div className="about-notes">
        <div>
          <h3>How I got here</h3>
          <p>I studied information technology in Mumbai, first a BSc and then an MSc. I started working in 2022, during the master’s, building dashboards and WhatsApp bot integrations. Since late 2023 I have worked on enterprise dashboards at iThink Logistics.</p>
        </div>
        <div>
          <h3>How I work</h3>
          <p>I question the approach before I polish it. One slow table at work led to a custom build, and then to a migration from Vue to Next.js. <AnimatedLink to="/articles/vue-to-nextjs-migration-table-performance">That story is here</AnimatedLink>.</p>
        </div>
        <div>
          <h3>What has my attention</h3>
          <p>Agentic AI: what agents do well, where they break, and which decisions should stay with people. I use Claude Code for prototypes and refactors, and <AnimatedLink to="/articles/why-everyone-should-learn-llms-agentic-ai">wrote about why everyone should learn this</AnimatedLink>.</p>
        </div>
      </div>
    </section>
  );
}
