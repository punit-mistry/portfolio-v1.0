// Turns raw captures of the live projects into responsive AVIF/WebP.
// Usage: node scripts/build-project-images.mjs <folder with <slug>__<name>.png>
// Desktop captures become 640/1280/1920 wide, phone captures 390/780.
import sharp from 'sharp';
import { mkdirSync, readdirSync } from 'fs';
import { join } from 'path';

const src = process.argv[2];
if (!src) throw new Error('Pass the folder that holds the captures');
sharp.concurrency(2);

await Promise.all(
  readdirSync(src).filter((f) => f.endsWith('.png')).map(async (file) => {
    const [slug, name] = file.replace('.png', '').split('__');
    const out = join('public/work', slug);
    mkdirSync(out, { recursive: true });
    const { width } = await sharp(join(src, file)).metadata();
    const widths = name === 'mobile' ? [390, 780] : [640, 1280, 1920];
    for (const w of widths) {
      const img = sharp(join(src, file)).resize(Math.min(w, width));
      await img.clone().avif({ quality: 58, effort: 4 }).toFile(join(out, `${name}-${w}.avif`));
      await img.clone().webp({ quality: 80 }).toFile(join(out, `${name}-${w}.webp`));
    }
  }),
);
