// Generates 1200x630 Open Graph cards into public/og/.
// Run locally after adding/editing an article: `npm run og:generate`, then commit
// the PNGs. Kept out of the deploy build so card text never depends on the
// fonts installed on the build machine.
import sharp from 'sharp';
import { mkdirSync } from 'fs';
import { getArticles } from './site-data.mjs';

const W = 1200;
const H = 630;
const BG = '#181818';
const TAN = '#b3a28a';
const TEAL = '#5fd0c5';
const TEXT = '#f2efe9';
const MUTED = '#9a958d';
const FONT = "'Segoe UI', 'Inter', 'Helvetica Neue', Arial, sans-serif";

const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function wrap(text, fontSize, maxWidth, maxLines) {
  const maxChars = Math.floor(maxWidth / (fontSize * 0.5));
  const lines = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    lines.length = maxLines;
    lines[maxLines - 1] = lines[maxLines - 1].replace(/\s*\S*$/, '') + '…';
  }
  return lines;
}

function card({ eyebrow, title, subtitle, footer }) {
  const titleSize = title.length > 60 ? 56 : 64;
  const titleLines = wrap(title, titleSize, 1000, 3);
  const subLines = subtitle ? wrap(subtitle, 28, 1000, 2) : [];
  const titleTop = 230;
  const lineGap = titleSize * 1.18;
  const subTop = titleTop + titleLines.length * lineGap + 20;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="glowA" cx="0.92" cy="0.05" r="0.6">
      <stop offset="0" stop-color="${TEAL}" stop-opacity="0.28"/>
      <stop offset="1" stop-color="${TEAL}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowB" cx="0.05" cy="1" r="0.6">
      <stop offset="0" stop-color="${TAN}" stop-opacity="0.22"/>
      <stop offset="1" stop-color="${TAN}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M40 0H0V40" fill="none" stroke="#ffffff" stroke-opacity="0.04"/>
    </pattern>
  </defs>
  <rect width="${W}" height="${H}" fill="${BG}"/>
  <rect width="${W}" height="${H}" fill="url(#grid)"/>
  <rect width="${W}" height="${H}" fill="url(#glowA)"/>
  <rect width="${W}" height="${H}" fill="url(#glowB)"/>
  <rect x="0" y="0" width="${W}" height="6" fill="${TAN}"/>

  <g font-family="${FONT}">
    <circle cx="100" cy="118" r="28" fill="none" stroke="${TAN}" stroke-width="2"/>
    <text x="100" y="128" text-anchor="middle" font-size="26" font-weight="700" fill="${TAN}">PM</text>
    <text x="146" y="127" font-size="26" font-weight="600" fill="${TEXT}">Punit Mistry</text>
    <text x="${W - 72}" y="127" text-anchor="end" font-size="20" font-weight="600" letter-spacing="3" fill="${TEAL}">${esc(eyebrow.toUpperCase())}</text>

    ${titleLines
      .map(
        (l, i) =>
          `<text x="72" y="${titleTop + i * lineGap}" font-size="${titleSize}" font-weight="700" fill="${TEXT}">${esc(l)}</text>`,
      )
      .join('\n    ')}
    ${subLines
      .map(
        (l, i) =>
          `<text x="72" y="${subTop + 28 + i * 40}" font-size="28" fill="${MUTED}">${esc(l)}</text>`,
      )
      .join('\n    ')}

    <rect x="72" y="${H - 104}" width="56" height="3" fill="${TEAL}"/>
    <text x="72" y="${H - 62}" font-size="22" fill="${MUTED}">${esc(footer)}</text>
    <text x="${W - 72}" y="${H - 62}" text-anchor="end" font-size="22" font-weight="600" fill="${TAN}">punit-dev.vercel.app</text>
  </g>
</svg>`;
}

async function render(file, opts) {
  await sharp(Buffer.from(card(opts))).png({ compressionLevel: 9 }).toFile(file);
  console.log(`✓ ${file}`);
}

mkdirSync('public/og/articles', { recursive: true });

await render('public/og/home.png', {
  eyebrow: 'Portfolio',
  title: 'Full Stack Developer building fast, polished web apps',
  subtitle: 'React · Next.js · Vue.js · Node.js · TypeScript',
  footer: 'Navi Mumbai, India',
});

for (const a of getArticles()) {
  await render(`public/og/articles/${a.id}.png`, {
    eyebrow: 'Article',
    title: a.title,
    subtitle: a.tags.slice(0, 4).join(' · '),
    footer: `${a.date} · ${a.readTime}`,
  });
}
