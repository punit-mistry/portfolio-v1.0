// Theme and motion preferences. The inline script in index.html applies them
// before first paint; this module keeps React and the page in sync afterwards.
import { useSyncExternalStore } from 'react';

type Theme = 'dark' | 'light';
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => {
  listeners.add(l);
  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  const onChange = () => { applyMotion(); emit(); };
  mq.addEventListener('change', onChange);
  return () => { listeners.delete(l); mq.removeEventListener('change', onChange); };
};
const store = (key: string, value: string) => {
  try { localStorage.setItem(key, value); } catch { /* storage can be blocked */ }
};
const read = (key: string) => {
  try { return localStorage.getItem(key); } catch { return null; }
};

export const getTheme = (): Theme => (document.documentElement.classList.contains('light') ? 'light' : 'dark');
export const isMotionReduced = () => {
  const saved = read('motion');
  return saved ? saved === 'reduced' : matchMedia('(prefers-reduced-motion: reduce)').matches;
};
function applyMotion() {
  const off = isMotionReduced();
  document.documentElement.classList.toggle('story', !off);
  document.documentElement.classList.toggle('still', off);
}

export function setTheme(theme: Theme, origin?: { x: number; y: number }) {
  const root = document.documentElement;
  const run = () => {
    root.classList.toggle('light', theme === 'light');
    root.classList.toggle('dark', theme === 'dark');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f5f4ef' : '#090a0b');
    store('theme', theme);
    emit();
  };
  if (!document.startViewTransition || isMotionReduced()) return run();
  root.style.setProperty('--vx', `${origin?.x ?? innerWidth}px`);
  root.style.setProperty('--vy', `${origin?.y ?? 0}px`);
  root.classList.add('theme-shift');
  document.startViewTransition(run).finished.finally(() => root.classList.remove('theme-shift'));
}
export const toggleTheme = (origin?: { x: number; y: number }) => setTheme(getTheme() === 'dark' ? 'light' : 'dark', origin);

export function toggleMotion() {
  store('motion', isMotionReduced() ? 'full' : 'reduced');
  applyMotion();
  emit();
}

export const useTheme = () => useSyncExternalStore(subscribe, getTheme, () => 'dark' as Theme);
export const useReducedMotion = () => useSyncExternalStore(subscribe, isMotionReduced, () => false);
