import { useEffect, useMemo, useRef, useState } from 'react';
import { ArticleRow } from '@/components/ArticleRow';
import { Arrow, CopyButton } from '@/components/ui-bits';
import { ARTICLES } from '@/data/articles';
import { PROJECTS } from '@/data/projects';
import { SITE } from '@/data/site';
import { AnimatedLink } from '@/lib/navigation';
import { parse, Prose } from '@/lib/markdown';
import { articleBody } from '@/lib/routes';

function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const body = document.querySelector('.prose');
      if (!body || !ref.current) return;
      const r = body.getBoundingClientRect();
      const done = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
      ref.current.style.transform = `scaleX(${done})`;
    };
    const on = () => { frame ||= requestAnimationFrame(update); };
    update();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(frame); };
  }, []);
  return <div className="read-bar" aria-hidden="true"><div ref={ref} /></div>;
}

export default function ArticlePage({ slug }: { slug: string }) {
  const at = ARTICLES.findIndex((a) => a.id === slug);
  const a = ARTICLES[at];
  const blocks = useMemo(() => parse(articleBody(slug)), [slug]);
  const toc = blocks.filter((b) => b.t === 'h2');
  const [here, setHere] = useState('');
  const newer = ARTICLES[at - 1];
  const older = ARTICLES[at + 1];
  const project = PROJECTS.find((p) => p.article === slug);
  const related = useMemo(
    () => ARTICLES.filter((x) => x.id !== slug)
      .map((x) => ({ x, n: x.tags.filter((t) => a.tags.includes(t)).length + (x.category === a.category ? 2 : 0) }))
      .sort((m, n) => n.n - m.n).slice(0, 3).map((r) => r.x),
    [slug, a],
  );

  useEffect(() => {
    // The current section is the last heading above the reading line. Any heading
    // crossing that line triggers a fresh look, so jumps are handled too.
    const heads = [...document.querySelectorAll('.prose h2')];
    const io = new IntersectionObserver(() => {
      const line = innerHeight * 0.3;
      setHere(heads.filter((h) => h.getBoundingClientRect().top < line).pop()?.id ?? '');
    }, { rootMargin: '100000px 0px -70% 0px' });
    heads.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, [slug]);

  const url = `${SITE.url}/articles/${slug}`;
  return (
    <article className="article" data-c="Article">
      <ScrollProgress />
      <header className="article-head wrap">
        <AnimatedLink to="/articles" className="u-line"><Arrow dir="left" /> All articles</AnimatedLink>
        <h1>{a.title}</h1>
        <p className="article-dek">{a.excerpt}</p>
        <p className="article-by">Punit Mistry <span><time dateTime={a.isoDate}>{a.date}</time></span> <span>{a.readTime}</span> <span>{a.category}</span></p>
      </header>
      <div className="article-grid wrap">
        {toc.length > 2 && (
          <nav className="toc" aria-label="On this page">
            <p>On this page</p>
            <ol>{toc.map((h) => <li key={h.id}><a href={`#${h.id}`} aria-current={h.id === here ? 'location' : undefined}>{h.text}</a></li>)}</ol>
          </nav>
        )}
        <div className="prose"><Prose blocks={blocks} /></div>
        <aside className="article-end">
          <div className="share">
            <p>Share this article</p>
            <CopyButton text={url} label="Copy link" done="Link copied" className="btn" />
            <a className="btn" target="_blank" rel="noopener noreferrer" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}>LinkedIn</a>
            <a className="btn" target="_blank" rel="noopener noreferrer" href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(a.title)}`}>X</a>
          </div>
          {project && <p>This article is about <AnimatedLink to={`/projects/${project.slug}`}>{project.name}</AnimatedLink>.</p>}
          <p className="tags">Topics: {a.tags.join(', ')}</p>
        </aside>
      </div>
      <nav className="article-turn wrap" aria-label="More articles">
        {older ? <AnimatedLink to={`/articles/${older.id}`}><small><Arrow dir="left" /> Previous</small><span>{older.title}</span></AnimatedLink> : <span />}
        {newer ? <AnimatedLink to={`/articles/${newer.id}`}><small>Next <Arrow /></small><span>{newer.title}</span></AnimatedLink> : <span />}
      </nav>
      <section className="related wrap" aria-labelledby="related-title">
        <h2 id="related-title" className="h-mid">Keep <em>reading</em></h2>
        <ul className="article-list">{related.map((r) => <ArticleRow key={r.id} a={r} />)}</ul>
      </section>
    </article>
  );
}
