import { useEffect, useRef } from 'react';
import { Command } from 'cmdk';
import { ARTICLES } from '@/data/articles';
import { PROJECTS } from '@/data/projects';
import { SECTIONS, SITE, SOCIALS } from '@/data/site';
import { useGo } from '@/lib/navigation';
import { toggleMotion, toggleTheme, useReducedMotion, useTheme } from '@/lib/prefs';

/** Every typed word must appear; matches at the start of a word in the name rank first. */
function rank(value: string, search: string, keywords: string[] = []) {
  const name = value.toLowerCase();
  const all = `${name} ${keywords.join(' ').toLowerCase()}`;
  const words = search.toLowerCase().trim().split(/\s+/);
  if (!words.every((w) => all.includes(w))) return 0;
  if (words.every((w) => ` ${name}`.includes(` ${w}`))) return name.startsWith('article') ? 0.9 : 1;
  return words.every((w) => name.includes(w)) ? 0.6 : 0.3;
}

export default function CommandPalette({ onClose, onHood, say }: { onClose: () => void; onHood: () => void; say: (msg: string) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const go = useGo();
  const theme = useTheme();
  const reduced = useReducedMotion();
  useEffect(() => { ref.current?.showModal(); }, []);

  const run = (fn: () => void) => () => { ref.current?.close(); fn(); };
  const open = (href: string) => () => { window.open(href, '_blank', 'noopener'); };
  const copy = () => navigator.clipboard.writeText(SITE.email).then(() => say('Email copied'), () => say(`Copy failed. The address is ${SITE.email}`));

  return (
    <dialog ref={ref} className="palette" aria-label="Command palette" onClose={onClose} onClick={(e) => { if (e.target === ref.current) ref.current.close(); }}>
      <Command label="Search commands" filter={rank} loop>
        <Command.Input placeholder="Go to a project, article or action" autoFocus />
        <Command.List>
          <Command.Empty>No match. Try a project name, or “theme”.</Command.Empty>
          <Command.Group heading="Actions">
            <Command.Item onSelect={run(copy)}>Copy email address</Command.Item>
            <Command.Item onSelect={run(open(SITE.resume))} keywords={['cv', 'resume', 'download']}>Open résumé (PDF)</Command.Item>
            {SOCIALS.map((s) => <Command.Item key={s.label} onSelect={run(open(s.href))}>Open {s.label}</Command.Item>)}
            <Command.Item onSelect={run(() => toggleTheme())} keywords={['dark', 'light', 'mode', 'colour']}>Switch to {theme === 'dark' ? 'light' : 'dark'} theme</Command.Item>
            <Command.Item onSelect={run(toggleMotion)} keywords={['animation', 'reduce']}>Turn {reduced ? 'on' : 'off'} motion</Command.Item>
            <Command.Item onSelect={run(onHood)} keywords={['grid', 'debug', 'inspect']}>Look under the hood</Command.Item>
          </Command.Group>
          <Command.Group heading="Sections">
            {SECTIONS.map((s) => <Command.Item key={s.hash} value={`section ${s.label}`} onSelect={run(() => go(s.hash === '#contact' ? s.hash : `/${s.hash}`))}>{s.label}</Command.Item>)}
          </Command.Group>
          <Command.Group heading="Projects">
            {PROJECTS.map((p) => <Command.Item key={p.slug} value={`project ${p.name}`} keywords={p.stack} onSelect={run(() => go(`/projects/${p.slug}`))}>{p.name}<small>{p.category}</small></Command.Item>)}
          </Command.Group>
          <Command.Group heading="Articles">
            <Command.Item onSelect={run(() => go('/articles'))}>All articles</Command.Item>
            {ARTICLES.map((a) => <Command.Item key={a.id} value={`article ${a.title}`} keywords={a.tags} onSelect={run(() => go(`/articles/${a.id}`))}>{a.title}</Command.Item>)}
          </Command.Group>
        </Command.List>
      </Command>
    </dialog>
  );
}
