import { useRef } from 'react';
import { Arrow } from '@/components/ui-bits';
import { EDUCATION, ROLES } from '@/data/experience';
import { SITE } from '@/data/site';
import { useGsap, type GsapKit } from '@/lib/gsap';
import { AnimatedLink } from '@/lib/navigation';

const setup = ({ gsap }: GsapKit, root: HTMLElement) => {
  gsap.utils.toArray<HTMLElement>('.role', root).forEach((role) => {
    gsap.fromTo(role.querySelector('.role-line i'), { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: role, start: 'top 80%', end: 'bottom 60%', scrub: 0.4 } });
    gsap.fromTo(role.querySelector('.role-year span'), { yPercent: 60 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: role, start: 'top 95%', end: 'top 45%', scrub: 0.4 } });
  });
};

export function Experience() {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, setup);
  return (
    <section ref={ref} id="experience" className="experience wrap" data-c="Experience" aria-labelledby="exp-title">
      <header className="exp-head">
        <h2 id="exp-title" className="h-mid">Where I’ve <em>worked</em></h2>
        <a href={SITE.resume} target="_blank" rel="noopener" className="u-line">Full résumé (PDF) <Arrow dir="out" /></a>
      </header>
      <ol className="roles">
        {ROLES.map((r) => (
          <li key={r.id} className="role">
            <div className="role-line" aria-hidden="true"><i /></div>
            <p className="role-year"><span>{r.from}</span><small>to {r.to === 'Now' ? 'now' : r.to}</small></p>
            <div className="role-body">
              <h3>{r.company}</h3>
              <p className="role-title">{r.title}</p>
              <p className="role-sum">{r.summary}</p>
              <details open>
                <summary>What I did</summary>
                <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </details>
              <p className="role-stack">{r.stack.join(', ')}</p>
              {r.article && <AnimatedLink to={`/articles/${r.article.slug}`} className="u-line">{r.article.label} <Arrow /></AnimatedLink>}
            </div>
          </li>
        ))}
      </ol>
      <ul className="education" aria-label="Education">
        {EDUCATION.map((e) => <li key={e.what}><span>{e.years}</span><strong>{e.what}</strong><span>{e.where}</span></li>)}
      </ul>
    </section>
  );
}
