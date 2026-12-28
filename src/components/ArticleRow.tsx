import type { ArticleMeta } from '@/data/articles';
import { AnimatedLink } from '@/lib/navigation';
import { Arrow } from './ui-bits';

const day = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
export const shortDate = (iso: string) => day.format(new Date(iso));

export function ArticleRow({ a }: { a: ArticleMeta }) {
  return (
    <li>
      <AnimatedLink to={`/articles/${a.id}`} className="article-row">
        <time dateTime={a.isoDate}>{shortDate(a.isoDate)}</time>
        <span className="article-name">{a.title}</span>
        <span className="article-kind">{a.category}</span>
        <span className="article-time">{a.readTime}</span>
        <Arrow />
      </AnimatedLink>
    </li>
  );
}
