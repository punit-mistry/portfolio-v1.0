// Used by scripts/prerender.mjs only; never shipped to the browser.
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App';
import { preload } from './lib/routes';

export async function render(path: string) {
  await preload(path);
  return renderToString(<StaticRouter location={path}><App /></StaticRouter>);
}
export { ALL_PATHS } from './lib/routes';
export { headHtml, metaFor } from './lib/seo';
export { ARTICLES } from './data/articles';
export { PROJECTS } from './data/projects';
export { SITE } from './data/site';
