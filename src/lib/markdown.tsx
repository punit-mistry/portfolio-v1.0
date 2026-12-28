// The small markdown subset the articles use, rendered to React elements.
import { useRef, useState, type ReactNode } from 'react';

type Block =
  | { t: 'h2'; text: string; id: string }
  | { t: 'h3'; text: string; id: string }
  | { t: 'p' | 'pull'; text: string }
  | { t: 'ul' | 'check'; items: string[] }
  | { t: 'table'; head: string[]; rows: string[][] }
  | { t: 'code'; lang: string; text: string };

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-');
const cells = (l: string) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

export function parse(md: string): Block[] {
  // Keep fenced code whole; everything else splits on blank lines.
  const chunks = md.trim().split(/(^```[\s\S]*?^```$)/m).flatMap((c) => (c.startsWith('```') ? [c] : c.split(/\n{2,}/)));
  const seen = new Map<string, number>();
  const unique = (id: string) => {
    const n = seen.get(id) ?? 0;
    seen.set(id, n + 1);
    return n ? `${id}-${n}` : id;
  };
  return chunks.map((c) => c.trim()).filter(Boolean).map((c): Block => {
    if (c.startsWith('```')) {
      const [first, ...rest] = c.split('\n');
      return { t: 'code', lang: first.slice(3).trim(), text: rest.slice(0, -1).join('\n') };
    }
    if (c.startsWith('### ')) return { t: 'h3', text: c.slice(4), id: unique(slugify(c.slice(4))) };
    if (c.startsWith('## ')) return { t: 'h2', text: c.slice(3), id: unique(slugify(c.slice(3))) };
    if (c.startsWith('- [ ] ')) return { t: 'check', items: c.split('\n').map((l) => l.replace(/^- \[ \] /, '')) };
    if (c.startsWith('- ')) return { t: 'ul', items: c.split('\n').map((l) => l.replace(/^- /, '')) };
    if (c.startsWith('|')) {
      const [head, , ...rows] = c.split('\n').map(cells);
      return { t: 'table', head, rows };
    }
    const pull = c.match(/^`([^`]+)`$/) ?? (/^\*\*\d/.test(c) ? null : c.match(/^\*\*([^*]{40,})\*\*$/));
    return pull ? { t: 'pull', text: pull[1] } : { t: 'p', text: c };
  });
}

const inline = (s: string): ReactNode[] =>
  s.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('`')) return <code key={i}>{part.slice(1, -1)}</code>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return link ? <a key={i} href={link[2]}>{link[1]}</a> : part;
  });

const TOKENS = /(\/\/.*|\/\*[\s\S]*?\*\/|#\s.*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|\b(const|let|var|function|return|if|else|for|while|import|from|export|default|async|await|new|class|extends|type|interface|try|catch|throw|true|false|null|undefined)\b|\b(\d[\d_.]*)\b/g;

function highlight(code: string): ReactNode[] {
  const out: ReactNode[] = [];
  let at = 0;
  for (const m of code.matchAll(TOKENS)) {
    if (m.index > at) out.push(code.slice(at, m.index));
    out.push(<span key={m.index} className={`tok-${m[1] ? 'c' : m[2] ? 's' : m[3] ? 'k' : 'n'}`}>{m[0]}</span>);
    at = m.index + m[0].length;
  }
  out.push(code.slice(at));
  return out;
}

function CodeBlock({ lang, text }: { lang: string; text: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); } catch { return; }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  };
  return (
    <figure className="code">
      <figcaption><span>{lang || 'code'}</span><button type="button" onClick={copy} aria-live="polite">{copied ? 'Copied' : 'Copy'}</button></figcaption>
      <pre tabIndex={0}><code>{highlight(text)}</code></pre>
    </figure>
  );
}

export function Prose({ blocks }: { blocks: Block[] }) {
  return blocks.map((b, i) => {
    switch (b.t) {
      case 'h2': return <h2 key={i} id={b.id}>{b.text}</h2>;
      case 'h3': return <h3 key={i} id={b.id}>{b.text}</h3>;
      case 'ul': return <ul key={i}>{b.items.map((x, j) => <li key={j}>{inline(x)}</li>)}</ul>;
      case 'check': return <ul key={i} className="check">{b.items.map((x) => <li key={x}><label><input type="checkbox" /> <span>{inline(x)}</span></label></li>)}</ul>;
      case 'pull': return <p key={i} className="pull">{b.text}</p>;
      case 'code': return <CodeBlock key={i} lang={b.lang} text={b.text} />;
      case 'table': return (
        <div key={i} className="table-scroll" tabIndex={0} role="region" aria-label="Comparison table">
          <table>
            <thead><tr>{b.head.map((h, j) => (h ? <th key={j} scope="col">{h}</th> : <td key={j} />))}</tr></thead>
            <tbody>{b.rows.map((r, j) => <tr key={j}>{r.map((c, k) => (k ? <td key={k}>{inline(c)}</td> : <th key={k} scope="row">{inline(c)}</th>))}</tr>)}</tbody>
          </table>
        </div>
      );
      default: return <p key={i}>{inline(b.text)}</p>;
    }
  });
}
