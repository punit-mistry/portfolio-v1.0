import type { CSSProperties } from 'react';
import { Monogram } from '@/components/Monogram';
import { Picture } from '@/components/Picture';
import { Arrow, MaskReveal, Roll } from '@/components/ui-bits';
import { ARTICLES } from '@/data/articles';
import { PROJECTS } from '@/data/projects';
import { AnimatedLink } from '@/lib/navigation';

export default function ProjectPage({ slug }: { slug: string }) {
  const at = PROJECTS.findIndex((p) => p.slug === slug);
  const p = PROJECTS[at];
  const next = PROJECTS[(at + 1) % PROJECTS.length];
  const article = ARTICLES.find((a) => a.id === p.article);
  const tone = { '--t-bg': p.tone.bg, '--t-fg': p.tone.fg, '--t-muted': p.tone.muted, '--t-accent': p.tone.accent } as CSSProperties;
  return (
    <article className="case" style={tone} data-c="CaseStudy">
      <header className="case-head wrap">
        <AnimatedLink to="/#work" className="u-line case-back"><Arrow dir="left" /> All work</AnimatedLink>
        <h1>{p.name}</h1>
        <p className="case-sum">{p.summary}</p>
        <dl className="case-facts">
          <div><dt>Type</dt><dd>{p.category}</dd></div>
          {p.year && <div><dt>Started</dt><dd>{p.year}</dd></div>}
          <div><dt>Role</dt><dd>{p.role}</dd></div>
          <div><dt>Built with</dt><dd>{p.stack.join(', ')}</dd></div>
        </dl>
        {(p.liveUrl || p.githubUrl) && (
          <div className="case-links">
            {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-tone"><Roll>Visit the live site</Roll> <Arrow dir="out" /></a>}
            {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-tone-quiet"><Roll>View the source</Roll> <Arrow dir="out" /></a>}
          </div>
        )}
      </header>

      {p.home ? (
        <div className="case-hero wrap">
          <Picture className="shot-wide" slug={p.slug} name={p.home.name} alt={p.home.alt} sizes="94vw" eager />
          {p.mobile && <Picture className="shot-tall" slug={p.slug} name={p.mobile.name} alt={p.mobile.alt} sizes="(min-width: 900px) 18vw, 32vw" mobile eager />}
        </div>
      ) : (
        <div className="case-blank wrap"><Monogram accent={false} /><p>Private work, so there are no screens to show here.</p></div>
      )}

      <div className="case-body wrap">
        <section className="case-problem"><h2>The problem</h2><p>{p.problem}</p></section>
        <section className="case-decisions">
          <h2>Decisions that <em>shaped it</em></h2>
          <ol>{p.decisions.map((d) => <li key={d.title}><h3>{d.title}</h3><p>{d.body}</p></li>)}</ol>
        </section>
      </div>

      {p.shots.length > 0 && (
        <div className={`case-shots wrap n${p.shots.length}`}>
          {p.shots.map((s) => (
            <figure key={s.name}>
              <MaskReveal><Picture slug={p.slug} name={s.name} alt={s.alt} sizes="(min-width: 900px) 60vw, 100vw" /></MaskReveal>
              {s.caption && <figcaption>{s.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}

      <div className="case-body wrap">
        <section className="case-problem"><h2>What shipped</h2><p>{p.solution}</p></section>
        <section className="case-status">
          <h2>Where it stands</h2>
          <ul>{p.outcomes.map((o) => <li key={o}>{o}</li>)}</ul>
          {article && <p><AnimatedLink to={`/articles/${article.id}`} className="u-line">Read the article: {article.title} <Arrow /></AnimatedLink></p>}
        </section>
      </div>

      <AnimatedLink
        to={`/projects/${next.slug}`} className="case-next" data-cursor="Next project"
        style={{ '--t-bg': next.tone.bg, '--t-fg': next.tone.fg, '--t-muted': next.tone.muted } as CSSProperties}
      >
        <span className="wrap"><small>Next project</small><strong>{next.name}</strong><Arrow /></span>
      </AnimatedLink>
    </article>
  );
}
