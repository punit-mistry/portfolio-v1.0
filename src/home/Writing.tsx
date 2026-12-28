import { Arrow, TextReveal } from '@/components/ui-bits';
import { ArticleRow } from '@/components/ArticleRow';
import { ARTICLES } from '@/data/articles';
import { AnimatedLink } from '@/lib/navigation';

export function Writing() {
  const [lead, ...rest] = ARTICLES;
  return (
    <section id="articles" className="writing wrap" data-c="Writing" aria-labelledby="writing-title">
      <TextReveal id="writing-title" className="h-big" lines={['Written down,', <>so I <em>remember.</em></>]} />
      <AnimatedLink to={`/articles/${lead.id}`} className="lead-article" data-cursor="Read">
        <span className="lead-meta">{lead.category}<br />{lead.date}<br />{lead.readTime}</span>
        <span className="lead-body"><strong>{lead.title}</strong><span>{lead.excerpt}</span></span>
      </AnimatedLink>
      <ul className="article-list">{rest.slice(0, 4).map((a) => <ArticleRow key={a.id} a={a} />)}</ul>
      <AnimatedLink to="/articles" className="btn">All {ARTICLES.length} articles <Arrow /></AnimatedLink>
    </section>
  );
}
