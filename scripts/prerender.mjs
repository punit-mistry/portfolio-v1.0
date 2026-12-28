// Runs after both Vite builds. Renders every route to static HTML with its own
// head tags, and writes the sitemap, RSS feed and 404 page from the same data.
import { mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'fs';
import { dirname, join } from 'path';

const DIST = 'dist';
const { ALL_PATHS, ARTICLES, PROJECTS, SITE, headHtml, metaFor, render } = await import('../dist-ssr/entry-server.js');
const template = readFileSync(join(DIST, 'index.html'), 'utf8');
for (const slot of ['<!--head-->', '<!--app-->']) if (!template.includes(slot)) throw new Error(`index.html lost its ${slot} slot`);

const page = async (path) =>
  template.replace('<!--head-->', () => headHtml(metaFor(path))).replace('<!--app-->', '').replace('<div id="root">', () => '<div id="root">' + html.get(path));
const html = new Map();
const write = (file, text) => { mkdirSync(dirname(join(DIST, file)), { recursive: true }); writeFileSync(join(DIST, file), text); };

for (const path of [...ALL_PATHS, '/404']) {
  html.set(path, await render(path));
  const meta = metaFor(path);
  const card = join(DIST, new URL(meta.image).pathname);
  if (!existsSync(card)) throw new Error(`Missing ${card}: run "npm run og:generate" and commit the result`);
  write(path === '/404' ? '404.html' : join(path, 'index.html'), await page(path));
}

const xml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const newest = ARTICLES[0].isoDate;
const entry = (path, lastmod, priority) => `  <url>\n    <loc>${SITE.url}${path}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''}\n    <priority>${priority}</priority>\n  </url>`;
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[entry('/', newest, '1.0'), entry('/articles', newest, '0.8'), ...PROJECTS.map((p) => entry(`/projects/${p.slug}`, '', '0.7')), ...ARTICLES.map((a) => entry(`/articles/${a.id}`, a.isoDate, '0.6'))].join('\n')}
</urlset>
`);

const rfc = (iso) => new Date(iso).toUTCString();
write('feed.xml', `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Punit Mistry — Blog</title>
    <link>${SITE.url}</link>
    <description>Articles about web development, React, Node.js, and building modern applications.</description>
    <language>en</language>
    <lastBuildDate>${rfc(newest)}</lastBuildDate>
    <atom:link href="${SITE.url}/feed.xml" rel="self" type="application/rss+xml"/>
${ARTICLES.map((a) => `    <item>
      <title>${xml(a.title)}</title>
      <link>${SITE.url}/articles/${a.id}</link>
      <description>${xml(a.excerpt)}</description>
      <pubDate>${rfc(a.isoDate)}</pubDate>
      <guid>${SITE.url}/articles/${a.id}</guid>
    </item>`).join('\n')}
  </channel>
</rss>
`);
rmSync('dist-ssr', { recursive: true, force: true });
console.log(`✓ prerendered ${html.size} pages, sitemap.xml and feed.xml`);
