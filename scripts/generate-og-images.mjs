// Generates the 1200x630 social cards in public/og and the site icons.
// Run locally after adding an article or project: `npm run og:generate`, then
// commit the files. Kept out of the deploy build so card text never depends on
// the fonts installed on the build machine.
import sharp from 'sharp';
import { mkdirSync, writeFileSync } from 'fs';
import { createServer } from 'vite';

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const { ARTICLES } = await vite.ssrLoadModule('/src/data/articles.ts');
const { PROJECTS } = await vite.ssrLoadModule('/src/data/projects.ts');
const { FLAT, ACCENT_PART } = await vite.ssrLoadModule('/src/mark/geometry.ts');
const { computePose, REST } = await vite.ssrLoadModule('/src/mark/pose.ts');
const { renderFaces } = await vite.ssrLoadModule('/src/mark/svg-renderer.ts');
await vite.close();

const W = 1200, H = 630;
const FONT = "'Geist', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif";
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const mark = (x, y, k, fg, accent) =>
  `<g transform="translate(${x} ${y}) scale(${k})">${FLAT.map((p, i) => `<polygon points="${p.points}" fill="${i === ACCENT_PART ? accent : fg}"/>`).join('')}</g>`;
const metal = `<linearGradient id="metal-a" gradientUnits="userSpaceOnUse" x1="-7" y1="-6" x2="6" y2="6"><stop offset="0" stop-color="#eceef1"/><stop offset=".2" stop-color="#a3a7ad"/><stop offset=".36" stop-color="#5b5f66"/><stop offset=".47" stop-color="#d5d8dd"/><stop offset=".56" stop-color="#7b7f86"/><stop offset=".78" stop-color="#36393e"/><stop offset="1" stop-color="#8d9198"/></linearGradient><linearGradient id="metal-b" gradientUnits="userSpaceOnUse" x1="-7" y1="-5" x2="7" y2="6"><stop offset="0" stop-color="#7c8087"/><stop offset="1" stop-color="#1c1e21"/></linearGradient>`;
const sculpture = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${renderFaces(computePose(REST)).map((f) => `<polygon points="${f.points}" fill="${f.fill}"/>`).join('')}</g>`;

function wrap(text, size, width, max) {
  const limit = Math.floor(width / (size * 0.5));
  const lines = [''];
  for (const word of text.split(/\s+/)) {
    const next = `${lines.at(-1)} ${word}`.trim();
    if (next.length > limit && lines.at(-1)) lines.push(word); else lines[lines.length - 1] = next;
  }
  if (lines.length > max) { lines.length = max; lines[max - 1] = lines[max - 1].replace(/\s*\S*$/, '…'); }
  return lines;
}
const text = (lines, x, y, size, fill, weight = 700, gap = 1.04) =>
  lines.map((l, i) => `<text x="${x}" y="${y + i * size * gap}" font-size="${size}" font-weight="${weight}" letter-spacing="${-size * 0.035}" fill="${fill}">${esc(l)}</text>`).join('');
const svg = (body, bg) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" font-family="${FONT}"><defs>${metal}</defs><rect width="${W}" height="${H}" fill="${bg}"/>${body}</svg>`);

mkdirSync('public/og/articles', { recursive: true });
mkdirSync('public/og/projects', { recursive: true });

const home = svg(
  `<text x="56" y="250" font-size="250" font-weight="700" letter-spacing="-15" fill="#f3f2ed">PUNIT</text>${sculpture(720, 285, 47)}
   <text x="1150" y="520" text-anchor="end" font-size="250" font-weight="700" letter-spacing="-15" fill="#f3f2ed">MISTRY.</text>
   <text x="62" y="588" font-size="26" fill="#a1a1aa">Full-stack developer building fast, expressive digital products</text>`, '#090a0b');

await Promise.all([
  sharp(home).png({ palette: true }).toFile('public/og/home.png'),
  ...ARTICLES.map((a) => {
    const size = a.title.length > 60 ? 72 : 84;
    const lines = wrap(a.title, size, 1060, 4);
    return sharp(svg(`${mark(64, 62, 7.2, '#f3f2ed', '#c6ff47')}<text x="1136" y="98" text-anchor="end" font-size="26" fill="#a1a1aa">${esc(a.category)}</text>
      ${text(lines, 60, 572 - (lines.length - 1) * size * 1.04 - 62, size, '#f3f2ed')}
      <text x="64" y="578" font-size="26" fill="#a1a1aa">Punit Mistry</text><text x="1136" y="578" text-anchor="end" font-size="26" fill="#a1a1aa">${esc(a.date)}, ${esc(a.readTime)}</text>`, '#090a0b'))
      .png({ palette: true }).toFile(`public/og/articles/${a.id}.png`);
  }),
  ...PROJECTS.map(async (p) => {
    const { bg, fg, muted, accent } = p.tone;
    const lines = wrap(p.name, 92, p.home ? 500 : 1060, 3);
    const base = sharp(svg(`${mark(64, 62, 7.2, fg, accent)}${text(lines, 60, 572 - (lines.length - 1) * 95 - 62, 92, fg)}<text x="64" y="578" font-size="26" fill="${muted}">${esc(p.category)}, case study</text>`, bg));
    const layers = p.home ? [{ input: await sharp(`public/work/${p.slug}/${p.home.name}-1280.webp`).resize(820).extract({ left: 0, top: 0, width: 600, height: 500 }).toBuffer(), left: 600, top: 130 }] : [];
    return base.composite(layers).jpeg({ quality: 86, mozjpeg: true }).toFile(`public/og/projects/${p.slug}.jpg`);
  }),
]);

// Icons, from the same eight parts.
const icon = (pad, bg = '#090a0b') => {
  const k = (512 - pad * 2) / 12.5;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="${bg}"/>${mark(pad, 256 - 3.5 * k, k, '#f3f2ed', '#c6ff47')}</svg>`;
};
writeFileSync('public/favicon.svg', icon(40));
const png = (size, pad) => sharp(Buffer.from(icon(pad))).resize(size).png().toBuffer();
for (const [file, size, pad] of [['favicon-16x16', 16, 14], ['favicon-32x32', 32, 22], ['apple-touch-icon', 180, 70], ['android-chrome-192x192', 192, 80], ['android-chrome-512x512', 512, 80]]) {
  const buf = await png(size, pad);
  writeFileSync(`public/${file}.png`, buf);
  await sharp(buf).webp({ lossless: true }).toFile(`public/${file}.webp`);
}
// A .ico file may simply wrap a PNG.
const ico = await png(32, 22);
const head = Buffer.alloc(22);
head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4);
head[6] = 32; head[7] = 32;
head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12);
head.writeUInt32LE(ico.length, 14); head.writeUInt32LE(22, 18);
writeFileSync('public/favicon.ico', Buffer.concat([head, ico]));
console.log(`✓ ${1 + ARTICLES.length + PROJECTS.length} cards and the icon set`);
