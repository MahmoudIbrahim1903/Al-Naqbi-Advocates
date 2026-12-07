/**
 * One-off portrait enhancement — run with `node scripts/enhance-portraits.mjs`.
 *
 * Reads the raw team photos from /images/ and writes cleaned-up versions to
 * /assets/source/ (abdalla.jpg, mohi.jpg), which `npm run images` then crops and
 * resizes for the site. Re-run only when the raw photos change.
 *
 *   Abdalla — small, soft, slightly red source: 2× Lanczos upscale, light denoise,
 *             gentle red/warmth correction, contrast lift, sharpening.
 *   Mohi    — hazy, washed-out source: dehaze (deeper blacks + contrast), a touch
 *             of saturation, sharpening.
 */
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const IN = path.join(root, 'images');
const OUT = path.join(root, 'assets', 'source');
fs.mkdirSync(OUT, { recursive: true });

const jobs = [
  {
    src: 'عبدالله النقبي.jpeg',
    out: 'abdalla.jpg',
    run: (img, { width }) =>
      img
        .resize(width * 2, null, { kernel: 'lanczos3' })
        .median(3)
        // Pull red down slightly and lift blue — the original skin and whites read pink.
        .recomb([
          [0.94, 0.04, 0.02],
          [0.0, 1.0, 0.0],
          [0.0, 0.02, 1.02],
        ])
        .linear(1.08, -10)
        .modulate({ saturation: 0.96, brightness: 1.02 })
        .sharpen({ sigma: 1.1, m1: 0.6, m2: 2.2 }),
  },
  {
    src: 'محي الدين.jpeg',
    out: 'mohi.jpg',
    run: (img) =>
      img
        .linear(1.13, -18)
        .gamma(2.2, 2.0) // slight mid-tone deepening
        .modulate({ saturation: 1.08 })
        .sharpen({ sigma: 0.9, m1: 0.5, m2: 1.8 }),
  },
];

for (const j of jobs) {
  const src = path.join(IN, j.src);
  if (!fs.existsSync(src)) {
    console.warn(`• ${j.src} not found — skipped`);
    continue;
  }
  const meta = await sharp(src).metadata();
  await j.run(sharp(src).rotate(), meta).jpeg({ quality: 95, chromaSubsampling: '4:4:4' }).toFile(path.join(OUT, j.out));
  console.log(`✓ ${j.out}`);
}
