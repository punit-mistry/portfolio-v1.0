// Runs after `vite build`. Link-preview crawlers (WhatsApp, LinkedIn, X, Slack…)
// don't execute JavaScript, so Helmet tags never reach them. This writes a copy of
// dist/index.html per article/project route with that page's title, description,
// canonical URL and Open Graph / Twitter tags baked in.
import sharp from 'sharp';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { SITE_URL, getArticles, getProjects } from './site-data.mjs';

const DIST = 'dist';
const template = readFileSync(join(DIST, 'index.html'), 'utf8');

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function setTag(html, attr, key, value) {
  const re = new RegExp(`<meta\\s+${attr}="${key.replace(/[:.]/g, '\\$&')}"\\s+content="[^"]*"\\s*/?>`);
  const tag = `<meta ${attr}="${key}" content="${esc(value)}" />`;
  return re.test(html) ? html.replace(re, tag) : html.replace('</head>', `  ${tag}\n  </head>`);
}

function render(meta) {
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${meta.url}" />`)
    .replace(/(<link rel="alternate" href=")[^"]*(" hreflang)/g, `$1${meta.url}$2`);

  const name = {
    description: meta.description,
    'twitter:title': meta.title,
    'twitter:description': meta.description,
    'twitter:image': meta.image,
    'twitter:image:alt': meta.imageAlt,
  };
  if (meta.keywords) name.keywords = meta.keywords;
  const property = {
    'og:title': meta.title,
    'og:description': meta.description,
    'og:type': meta.type,
    'og:url': meta.url,
    'og:image': meta.image,
    'og:image:secure_url': meta.image,
    'og:image:width': meta.width,
    'og:image:height': meta.height,
    'og:image:alt': meta.imageAlt,
  };
  for (const [k, v] of Object.entries(name)) html = setTag(html, 'name', k, v);
  for (const [k, v] of Object.entries(property)) html = setTag(html, 'property', k, v);
  return html;
}

function write(route, html) {
  const file = join(DIST, route, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  console.log(`✓ /${route}`);
}

for (const a of getArticles()) {
  const ogFile = `og/articles/${a.id}.png`;
  if (!existsSync(join(DIST, ogFile))) {
    throw new Error(`Missing ${ogFile}: run "npm run og:generate" and commit the result`);
  }
  write(
    `articles/${a.id}`,
    render({
      title: `${a.title} — Punit Mistry`,
      description: a.excerpt,
      keywords: a.tags.join(', '),
      type: 'article',
      url: `${SITE_URL}/articles/${a.id}`,
      image: `${SITE_URL}/${ogFile}`,
      imageAlt: a.title,
      width: 1200,
      height: 630,
    }),
  );
}

// Project screenshots are up to 2 MB; WhatsApp drops previews for large images,
// so each gets a 1200x630 JPEG crop for sharing.
mkdirSync(join(DIST, 'og/projects'), { recursive: true });
for (const p of getProjects()) {
  const ogFile = `og/projects/${p.slug}.jpg`;
  await sharp(join(DIST, p.image))
    .resize(1200, 630, { fit: 'cover', position: 'top' })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(join(DIST, ogFile));
  write(
    `projects/${p.slug}`,
    render({
      title: `${p.name} — Punit Mistry`,
      description: p.description,
      type: 'website',
      url: `${SITE_URL}/projects/${p.slug}`,
      image: `${SITE_URL}/${ogFile}`,
      imageAlt: `${p.name} — project screenshot`,
      width: 1200,
      height: 630,
    }),
  );
}
