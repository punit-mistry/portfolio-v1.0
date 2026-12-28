import { useRef, type CSSProperties } from 'react';
import { Arrow, Roll } from '@/components/ui-bits';
import { Picture } from '@/components/Picture';
import { ARCHIVE, FEATURED, type Project } from '@/data/projects';
import { useGsap, type GsapKit } from '@/lib/gsap';
import { AnimatedLink } from '@/lib/navigation';

const toneOf = (p: Project) => ({ '--t-bg': p.tone.bg, '--t-fg': p.tone.fg, '--t-muted': p.tone.muted, '--t-accent': p.tone.accent }) as CSSProperties;
const no = (i: number) => String(i + 1).padStart(2, '0');

const setup = ({ gsap }: GsapKit, root: HTMLElement) => {
  const mm = gsap.matchMedia(root);
  mm.add('(min-width: 1024px)', () => {
    const items = gsap.utils.toArray<HTMLElement>('.show-item', root);
    const plates = gsap.utils.toArray<HTMLElement>('.plate', root);
    const digits = root.querySelector<HTMLElement>('.show-digits');
    const activate = (i: number) => {
      const t = FEATURED[i].tone;
      root.style.setProperty('--t-bg', t.bg);
      root.style.setProperty('--t-fg', t.fg);
      root.style.setProperty('--t-muted', t.muted);
      root.style.setProperty('--t-accent', t.accent);
      if (digits) digits.style.transform = `translateY(${-i}em)`;
      plates.forEach((p, k) => { p.inert = k !== i; });
    };
    plates.forEach((p, k) => { p.inert = k !== 0; });
    items.forEach((item, i) => {
      if (!i) return;
      gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: item, start: 'top 85%', end: 'top 25%', scrub: 0.4 } })
        .fromTo(plates[i], { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)' }, 0)
        .fromTo(plates[i].querySelector('.plate-in'), { yPercent: 14, rotateX: -9 }, { yPercent: 0, rotateX: 0 }, 0)
        // One wipe line: the old project leaves above it as the new one arrives below.
        .fromTo(plates[i - 1], { clipPath: 'inset(0% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 100% 0%)', immediateRender: false }, 0)
        .to(plates[i - 1].querySelector('.plate-in'), { yPercent: -12 }, 0);
      gsap.timeline({ scrollTrigger: { trigger: item, start: 'top 55%', onEnter: () => activate(i), onLeaveBack: () => activate(i - 1) } });
    });
    return () => {
      root.removeAttribute('style');
      plates.forEach((p) => { p.inert = false; });
      if (digits) digits.style.transform = '';
    };
  });
  return () => mm.revert();
};

function Shots({ p, eagerSizes }: { p: Project; eagerSizes: string }) {
  return (
    <>
      {p.home && <Picture className="shot-wide" slug={p.slug} name={p.home.name} alt={p.home.alt} sizes={eagerSizes} />}
      {p.mobile && <Picture className="shot-tall" slug={p.slug} name={p.mobile.name} alt={p.mobile.alt} sizes="(min-width: 1024px) 14vw, 30vw" mobile />}
    </>
  );
}

export function ProjectShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  useGsap(ref, setup);
  return (
    <section id="work" data-c="ProjectShowcase" aria-labelledby="work-title">
      <h2 id="work-title" className="sr-only">Selected work</h2>
      <div ref={ref} className="show">
        <div className="wrap show-grid">
          <div className="show-stage">
            <div className="show-pin">
              <div className="show-count" aria-hidden="true">
                <span className="show-window"><span className="show-digits">{FEATURED.map((p, i) => <span key={p.slug}>{no(i)}</span>)}</span></span>
                <span>of {no(FEATURED.length - 1)}</span>
              </div>
              <div className="plates">
                {FEATURED.map((p) => (
                  <AnimatedLink key={p.slug} to={`/projects/${p.slug}`} className="plate" data-cursor="View case study" aria-label={`${p.name} case study`}>
                    <span className="plate-in"><Shots p={p} eagerSizes="58vw" /></span>
                  </AnimatedLink>
                ))}
              </div>
            </div>
          </div>
          <div className="show-list">
            {FEATURED.map((p, i) => (
              <article key={p.slug} className="show-item" style={toneOf(p)}>
                <AnimatedLink to={`/projects/${p.slug}`} className="show-inline" tabIndex={-1} aria-hidden="true"><Shots p={p} eagerSizes="100vw" /></AnimatedLink>
                <div className="show-copy">
                  <p className="show-meta"><span className="show-no">{no(i)}</span> {p.category}{p.year && `, ${p.year}`}</p>
                  <h3>{p.name}</h3>
                  <p className="show-sum">{p.summary}</p>
                  <dl>
                    <div><dt>Problem</dt><dd>{p.problem}</dd></div>
                    <div><dt>Solution</dt><dd>{p.solution}</dd></div>
                    <div><dt>Role</dt><dd>{p.role}</dd></div>
                    <div><dt>Built with</dt><dd>{p.stack.join(', ')}</dd></div>
                  </dl>
                  <div className="show-links">
                    <AnimatedLink to={`/projects/${p.slug}`} className="btn btn-tone"><Roll>Case study</Roll><span className="sr-only"> of {p.name}</span> <Arrow /></AnimatedLink>
                    {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="u-line">Live site<span className="sr-only"> of {p.name}</span> <Arrow dir="out" /></a>}
                    {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="u-line">Source<span className="sr-only"> of {p.name}</span> <Arrow dir="out" /></a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <div className="archive wrap" data-c="Archive">
        <h3 className="archive-title">Also <em>built</em></h3>
        <ul>
          {ARCHIVE.map((p) => (
            <li key={p.slug}>
              <AnimatedLink to={`/projects/${p.slug}`} className="archive-row">
                <span className="archive-name">{p.name}</span>
                <span className="archive-kind">{p.category}{p.year && `, ${p.year}`}</span>
                <span className="archive-sum">{p.summary}</span>
                <Arrow />
              </AnimatedLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
