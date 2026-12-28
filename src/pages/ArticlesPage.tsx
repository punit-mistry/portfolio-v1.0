import { useDeferredValue, useMemo, useState } from 'react';
import { ArticleRow } from '@/components/ArticleRow';
import { ARTICLES, CATEGORIES } from '@/data/articles';
import { AnimatedLink } from '@/lib/navigation';

export default function ArticlesPage() {
  const [cat, setCat] = useState('All');
  const [query, setQuery] = useState('');
  const q = useDeferredValue(query.trim().toLowerCase());
  const list = useMemo(
    () => ARTICLES.filter((a) => (cat === 'All' || a.category === cat) && (!q || `${a.title} ${a.excerpt} ${a.tags.join(' ')}`.toLowerCase().includes(q))),
    [cat, q],
  );
  const idle = cat === 'All' && !q;
  const lead = ARTICLES[0];
  const rows = idle ? list.slice(1) : list;
  return (
    <div className="journal wrap" data-c="ArticlesPage">
      <h1 className="h-big">Notes from <em>real builds</em></h1>
      {idle && (
        <AnimatedLink to={`/articles/${lead.id}`} className="lead-article" data-cursor="Read">
          <span className="lead-meta">Latest<br />{lead.date}<br />{lead.readTime}</span>
          <span className="lead-body"><strong>{lead.title}</strong><span>{lead.excerpt}</span></span>
        </AnimatedLink>
      )}
      <div className="journal-tools">
        <div role="group" aria-label="Filter by category" className="filters">
          {['All', ...CATEGORIES].map((c) => <button key={c} type="button" aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}
        </div>
        <label className="search"><span className="sr-only">Search articles</span><input type="search" placeholder="Search articles" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
      </div>
      <p className="sr-only" role="status">{list.length} {list.length === 1 ? 'article' : 'articles'}</p>
      {list.length ? (
        <ul className="article-list">{rows.map((a) => <ArticleRow key={a.id} a={a} />)}</ul>
      ) : (
        <div className="empty"><p>Nothing matches{query && <> “{query}”</>}{cat !== 'All' && <> in {cat}</>}.</p><button type="button" className="btn" onClick={() => { setQuery(''); setCat('All'); }}>Show all articles</button></div>
      )}
    </div>
  );
}
