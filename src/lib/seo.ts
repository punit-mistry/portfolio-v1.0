// One source for titles, descriptions, social tags and structured data. The
// prerender script bakes it into each page; the client applies it on navigation.
import { ARTICLES } from '@/data/articles';
import { FAQS } from '@/data/faqs';
import { PROJECTS } from '@/data/projects';
import { SITE, SOCIALS } from '@/data/site';
import { matchRoute } from './routes';

export interface Meta {
  title: string;
  description: string;
  url: string;
  type: 'website' | 'article';
  image: string;
  imageAlt: string;
  noindex?: boolean;
  published?: string;
  jsonLd: object[];
}

const me = { '@type': 'Person', '@id': `${SITE.url}/#person`, name: SITE.name, url: `${SITE.url}/` };
const person = {
  ...me,
  jobTitle: SITE.role,
  email: `mailto:${SITE.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Navi Mumbai', addressRegion: 'Maharashtra', addressCountry: 'IN' },
  sameAs: SOCIALS.map((s) => s.href),
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Nagindas Khandwala College' },
  knowsAbout: ['React', 'Next.js', 'Vue.js', 'Node.js', 'TypeScript', 'JavaScript', 'Express', 'MongoDB', 'Tailwind CSS', 'GSAP', 'Three.js'],
};
const crumbs = (...items: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE.url + path })),
});

export function metaFor(path: string): Meta {
  const { key, slug } = matchRoute(path);
  const home = `${SITE.url}/og/home.png`;

  if (key === 'project') {
    const p = PROJECTS.find((x) => x.slug === slug)!;
    const url = `${SITE.url}/projects/${slug}`;
    const image = `${SITE.url}/og/projects/${slug}.jpg`;
    return {
      title: `${p.name}: ${p.category.toLowerCase()} case study — Punit Mistry`,
      description: p.summary, url, type: 'website', image, imageAlt: `${p.name}, a project by Punit Mistry`,
      jsonLd: [
        {
          '@type': 'SoftwareApplication', name: p.name, description: p.summary, url: p.liveUrl ?? url, mainEntityOfPage: url,
          applicationCategory: p.schemaCategory, operatingSystem: 'Web', image, creator: me, ...(p.year && { dateCreated: p.year }),
        },
        crumbs(['Home', '/'], [p.name, `/projects/${slug}`]),
      ],
    };
  }
  if (key === 'article') {
    const a = ARTICLES.find((x) => x.id === slug)!;
    const url = `${SITE.url}/articles/${slug}`;
    const image = `${SITE.url}/og/articles/${slug}.png`;
    return {
      title: `${a.title} — Punit Mistry`, description: a.excerpt, url, type: 'article', image, imageAlt: a.title, published: a.isoDate,
      jsonLd: [
        {
          '@type': 'Article', headline: a.title, description: a.excerpt, datePublished: a.isoDate, author: me, publisher: me,
          image, url, mainEntityOfPage: url, keywords: a.tags.join(', '),
        },
        crumbs(['Home', '/'], ['Articles', '/articles'], [a.title, `/articles/${slug}`]),
      ],
    };
  }
  if (key === 'articles') {
    return {
      title: 'Articles on frontend performance, full-stack builds and AI — Punit Mistry',
      description: 'Notes from building real products: migrating from Vue.js to Next.js, tables that stay fast, WhatsApp automation, and learning agentic AI.',
      url: `${SITE.url}/articles`, type: 'website', image: home, imageAlt: 'Punit Mistry — Full Stack Developer',
      jsonLd: [
        { '@type': 'Blog', name: 'Articles by Punit Mistry', url: `${SITE.url}/articles`, author: me, blogPost: ARTICLES.map((a) => ({ '@type': 'BlogPosting', headline: a.title, url: `${SITE.url}/articles/${a.id}`, datePublished: a.isoDate })) },
        crumbs(['Home', '/'], ['Articles', '/articles']),
      ],
    };
  }
  if (key === 'missing') {
    return { title: 'Page not found — Punit Mistry', description: SITE.description, url: `${SITE.url}/`, type: 'website', image: home, imageAlt: SITE.name, noindex: true, jsonLd: [] };
  }
  return {
    title: SITE.title, description: SITE.description, url: `${SITE.url}/`, type: 'website', image: home,
    imageAlt: 'Punit Mistry — Full Stack Developer portfolio',
    jsonLd: [
      person,
      { '@type': 'WebSite', name: 'Punit Mistry — Full Stack Developer', url: `${SITE.url}/`, description: SITE.description, author: me },
      {
        '@type': 'ProfessionalService', name: 'Punit Mistry — Full Stack Developer', description: 'Freelance full stack development with React, Next.js, Vue.js, Node.js and TypeScript.',
        url: `${SITE.url}/`, image: home, telephone: SITE.phone, email: SITE.email, priceRange: '₹50,000 – ₹5,00,000+', address: person.address, founder: me,
      },
      { '@type': 'ItemList', name: 'Selected work', itemListElement: PROJECTS.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: `${SITE.url}/projects/${p.slug}` })) },
      { '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function headHtml(m: Meta): string {
  const name = (k: string, v: string) => `<meta name="${k}" content="${esc(v)}" />`;
  const prop = (k: string, v: string) => `<meta property="${k}" content="${esc(v)}" />`;
  return [
    `<title>${esc(m.title)}</title>`,
    name('description', m.description),
    m.noindex ? name('robots', 'noindex') : `<link rel="canonical" href="${m.url}" />`,
    prop('og:type', m.type), prop('og:site_name', SITE.name), prop('og:locale', 'en_IN'),
    prop('og:title', m.title), prop('og:description', m.description), prop('og:url', m.url),
    prop('og:image', m.image), prop('og:image:secure_url', m.image), prop('og:image:width', '1200'), prop('og:image:height', '630'), prop('og:image:alt', m.imageAlt),
    ...(m.published ? [prop('article:published_time', m.published), prop('article:author', SITE.url)] : []),
    name('twitter:card', 'summary_large_image'), name('twitter:title', m.title), name('twitter:description', m.description),
    name('twitter:image', m.image), name('twitter:image:alt', m.imageAlt),
    m.jsonLd.length ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': m.jsonLd }).replace(/</g, '\\u003c')}</script>` : '',
  ].filter(Boolean).join('\n    ');
}

const MANAGED = 'title, meta[name="description"], meta[name="robots"], link[rel="canonical"], meta[property^="og:"], meta[property^="article:"], meta[name^="twitter:"], script[type="application/ld+json"]';

/** Swap the document head after a client-side navigation. */
export function applyMeta(m: Meta) {
  document.head.querySelectorAll(MANAGED).forEach((n) => n.remove());
  const t = document.createElement('template');
  t.innerHTML = headHtml(m);
  document.head.append(t.content);
}
