import type { ComponentType } from 'react';
import { ARTICLES } from '@/data/articles';
import { PROJECTS } from '@/data/projects';

const pages = {
  home: () => import('@/pages/HomePage'),
  project: () => import('@/pages/ProjectPage'),
  articles: () => import('@/pages/ArticlesPage'),
  article: () => import('@/pages/ArticlePage'),
  missing: () => import('@/pages/NotFoundPage'),
};
export type PageKey = keyof typeof pages;
export interface Match { key: PageKey; slug: string }

export const normalise = (path: string) => path.replace(/\/+$/, '') || '/';

export function matchRoute(raw: string): Match {
  const path = normalise(raw);
  if (path === '/') return { key: 'home', slug: '' };
  if (path === '/articles') return { key: 'articles', slug: '' };
  const [, kind, slug = '', extra] = path.split('/');
  if (!extra && kind === 'articles' && ARTICLES.some((a) => a.id === slug)) return { key: 'article', slug };
  if (!extra && kind === 'projects' && PROJECTS.some((p) => p.slug === slug)) return { key: 'project', slug };
  return { key: 'missing', slug: '' };
}

export const ALL_PATHS = ['/', '/articles', ...PROJECTS.map((p) => `/projects/${p.slug}`), ...ARTICLES.map((a) => `/articles/${a.id}`)];

const bodies = import.meta.glob<string>('/src/content/articles/*.md', { query: '?raw', import: 'default' });
const ready = new Map<string, unknown>();
const pending = new Map<string, Promise<void>>();

function load(id: string, get: () => Promise<unknown>) {
  if (ready.has(id)) return Promise.resolve();
  let job = pending.get(id);
  if (!job) {
    job = get()
      .then((v) => { ready.set(id, v); })
      .finally(() => pending.delete(id));
    pending.set(id, job);
  }
  return job;
}

/** Fetch the code and content for a path, so rendering it is synchronous. */
export async function preload(path: string) {
  const { key, slug } = matchRoute(path);
  await Promise.all([
    load(`page:${key}`, () => pages[key]().then((m) => m.default)),
    key === 'article' ? load(`body:${slug}`, bodies[`/src/content/articles/${slug}.md`]) : undefined,
  ]);
}
export const isReady = (path: string) => {
  const { key, slug } = matchRoute(path);
  return ready.has(`page:${key}`) && (key !== 'article' || ready.has(`body:${slug}`));
};
export const pageFor = (key: PageKey) => ready.get(`page:${key}`) as ComponentType<{ slug: string }> | undefined;
export const articleBody = (slug: string) => (ready.get(`body:${slug}`) as string | undefined) ?? '';
