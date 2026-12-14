// Reads article and project metadata straight from the TSX source so the
// build scripts (OG images, prerendered meta) never drift from the UI.
import { readFileSync } from 'fs';

export const SITE_URL = 'https://punit-dev.vercel.app';
export const SITE_NAME = 'Punit Mistry';

const str = `'((?:[^'\\\\]|\\\\.)*)'`;
const unescape = (s) => s.replace(/\\(.)/g, '$1');

export const slugify = (name) => name.toLowerCase().replace(/\s+/g, '-');

export function getArticles() {
  const src = readFileSync('src/sections/Blog.tsx', 'utf8');
  const re = new RegExp(
    `id:\\s*${str},\\s*title:\\s*${str},\\s*excerpt:\\s*${str},\\s*date:\\s*${str}[\\s\\S]*?readTime:\\s*${str},\\s*tags:\\s*\\[([^\\]]*)\\]`,
    'g',
  );
  const articles = [...src.matchAll(re)].map((m) => ({
    id: unescape(m[1]),
    title: unescape(m[2]),
    excerpt: unescape(m[3]),
    date: unescape(m[4]),
    readTime: unescape(m[5]),
    tags: [...m[6].matchAll(new RegExp(str, 'g'))].map((t) => unescape(t[1])),
  }));
  if (articles.length === 0) throw new Error('site-data: no articles parsed from Blog.tsx');
  return articles;
}

export function getProjects() {
  const src = readFileSync('src/sections/Work.tsx', 'utf8');
  const re = new RegExp(
    `name:\\s*${str},\\s*description:\\s*${str},\\s*tech:\\s*${str},\\s*image:\\s*${str}`,
    'g',
  );
  const projects = [...src.matchAll(re)].map((m) => ({
    name: unescape(m[1]),
    slug: slugify(unescape(m[1])),
    description: unescape(m[2]),
    tech: unescape(m[3]),
    image: unescape(m[4]),
  }));
  if (projects.length === 0) throw new Error('site-data: no projects parsed from Work.tsx');
  return projects;
}
