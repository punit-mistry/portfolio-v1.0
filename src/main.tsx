import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import './styles/index.css';
import App from './App';
import { preload } from './lib/routes';

const root = document.getElementById('root')!;
const app = <BrowserRouter><App /></BrowserRouter>;

// Load this page's code first, so hydration matches the prerendered HTML.
preload(location.pathname).then(() => {
  if (root.firstElementChild) hydrateRoot(root, app);
  else createRoot(root).render(app);
});
