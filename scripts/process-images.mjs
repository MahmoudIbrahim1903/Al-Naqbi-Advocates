/**
 * Image pipeline — run with `npm run images` (also runs automatically before dev/build).
 *
 * Reads the client's originals from /assets/source/ and writes optimised files to
 * /public/images/generated/ plus a manifest at /src/generated/images.json that the
 * page components read. Missing source files are skipped; the site then falls back
 * to the CSS/SVG scales emblem so nothing breaks.
 *
 *   logo.jpg     → transparent cut-out (white background removed) + dark-panel version,
 *                  favicons, apple-touch icon, Open Graph share image
 *   abdalla.jpg  → cropped to the face-in-arch area (crop set in src/site.config.mjs)
 *   mohi.jpg     → same
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { site } from '../src/site.config.mjs';
import { emblemSvg } from '../src/lib/emblem.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = process.env.IMG_SRC ? path.resolve(process.env.IMG_SRC) : path.join(root, 'assets', 'source');
const OUT = path.join(root, 'public', 'images', 'generated');
const MANIFEST = path.join(root, 'src', 'generated', 'images.json');
const PUB = '/images/generated';
const NAVY = '#070b14';

// Start clean so removed/renamed source files never leave stale outputs behind.
fs.rmSync(OUT, { recursive: true, force: true });
for (const f of ['favicon-32.png', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png']) fs.rmSync(path.join(root, 'public', f), { force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });

const manifest = { logo: null, portraits: {}, favicon: 'svg', og: null };
const has = (f) => fs.existsSync(path.join(SRC, f));

/** Remove the white background that touches the image border (flood fill), keep inner whites. */
async function cutOutWhite(input) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const isBg = new Uint8Array(w * h);
  const near = (i) => {
    const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
    const mn = Math.min(r, g, b), mx = Math.max(r, g, b);
    return mn >= 215 && mx - mn < 40;
  };
  const stack = [];
  for (let x = 0; x < w; x++) stack.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y++) stack.push(y * w, y * w + w - 1);
  while (stack.length) {
    const p = stack.pop();
    if (isBg[p] || !near(p)) continue;
    isBg[p] = 1;
    const x = p % w, y = (p / w) | 0;
    if (x > 0) stack.push(p - 1);
    if (x < w - 1) stack.push(p + 1);
    if (y > 0) stack.push(p - w);
    if (y < h - 1) stack.push(p + w);
  }
  for (let p = 0; p < w * h; p++) {
    const i = p * 4;
    if (isBg[p]) { data[i + 3] = 0; continue; }
    // Soften the anti-aliased rim: pixels next to the background become partly transparent.
    const x = p % w, y = (p / w) | 0;
    const edge = (x > 0 && isBg[p - 1]) || (x < w - 1 && isBg[p + 1]) || (y > 0 && isBg[p - w]) || (y < h - 1 && isBg[p + w]);
    if (!edge) continue;
    const mn = Math.min(data[i], data[i + 1], data[i + 2]);
    if (mn < 150) continue;
    const a = Math.max(0.05, Math.min(1, (255 - mn) / 105));
    for (let c = 0; c < 3; c++) data[i + c] = Math.max(0, Math.min(255, Math.round((data[i + c] - 255 * (1 - a)) / a)));
    data[i + 3] = Math.round(a * 255);
  }
  return sharp(data, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
}

async function processLogo() {
  if (!has('logo.jpg')) return console.warn('• logo.jpg not found — using SVG emblem fallback');
  const src = path.join(SRC, 'logo.jpg');
  const trimmedOpaque = await sharp(src).trim({ background: '#ffffff', threshold: 30 }).toBuffer();
  const cut = await sharp(await cutOutWhite(trimmedOpaque)).trim().png().toBuffer();
  const meta = await sharp(cut).metadata();
  const widths = [240, 400, 640].filter((x) => x <= meta.width);
  if (meta.width < 640 && !widths.includes(meta.width)) widths.push(meta.width);
  const ratio = meta.height / meta.width;
  for (const W of widths) {
    await sharp(cut).resize(W).webp({ quality: 88, alphaQuality: 95 }).toFile(path.join(OUT, `logo-${W}.webp`));
    await sharp(cut).resize(W).png({ compressionLevel: 9, palette: true, quality: 90 }).toFile(path.join(OUT, `logo-${W}.png`));
    // Panel version: same artwork on the brand navy (for logoMode: 'panel').
    await sharp(trimmedOpaque).resize(W).webp({ quality: 86 }).toFile(path.join(OUT, `logo-panel-${W}.webp`));
    await sharp(trimmedOpaque).resize(W).jpeg({ quality: 86, mozjpeg: true }).toFile(path.join(OUT, `logo-panel-${W}.jpg`));
  }
  manifest.logo = { widths, ratio, base: `${PUB}/logo` };

  // Favicons + touch icons: the logo, padded on a navy rounded square.
  const square = async (size, pad = 0.1, radius = 0.18) => {
    const inner = Math.round(size * (1 - pad * 2));
    const art = await sharp(cut).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
    const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${size * radius}" fill="${NAVY}"/></svg>`);
    return sharp(bg).composite([{ input: art, gravity: 'center' }]).png();
  };
  await (await square(32, 0.04, 0.2)).toFile(path.join(root, 'public', 'favicon-32.png'));
  await (await square(180, 0.1, 0)).toFile(path.join(root, 'public', 'apple-touch-icon.png'));
  await (await square(192)).toFile(path.join(root, 'public', 'icon-192.png'));
  await (await square(512)).toFile(path.join(root, 'public', 'icon-512.png'));
  manifest.favicon = 'png';

  // Open Graph image 1200×630: dark navy, thin gold rules, logo centred.
  const og = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <defs><radialGradient id="g" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#14213d"/><stop offset="1" stop-color="${NAVY}"/></radialGradient></defs>
    <rect width="1200" height="630" fill="url(#g)"/>
    <rect x="28" y="28" width="1144" height="574" rx="18" fill="none" stroke="#c9a24a" stroke-opacity=".55"/></svg>`);
  const art = await sharp(cut).resize(900, 500, { fit: 'inside' }).toBuffer();
  await sharp(og).composite([{ input: art, gravity: 'center' }]).png({ compressionLevel: 9 }).toFile(path.join(OUT, 'og.png'));
  manifest.og = `${PUB}/og.png`;
  console.log('✓ logo, favicons, OG image');
}

async function processPortraits() {
  for (const person of site.team) {
    if (!person.image || !has(person.image)) {
      console.warn(`• ${person.image} not found — card shows the emblem placeholder`);
      continue;
    }
    const src = path.join(SRC, person.image);
    const { width: W, height: H } = await sharp(src).metadata();
    const c = person.crop || { left: 0, top: 0, width: 1, height: 1 };
    const region = {
      left: Math.round(W * c.left),
      top: Math.round(H * c.top),
      width: Math.min(W - Math.round(W * c.left), Math.round(W * c.width)),
      height: Math.min(H - Math.round(H * c.top), Math.round(H * c.height)),
    };
    const cropped = await sharp(src).extract(region).toBuffer();
    const ratio = region.height / region.width;
    const widths = [320, 480, 640].filter((x) => x <= region.width);
    if (!widths.length) widths.push(region.width);
    for (const w of widths) {
      await sharp(cropped).resize(w).webp({ quality: 80 }).toFile(path.join(OUT, `${person.id}-${w}.webp`));
      await sharp(cropped).resize(w).jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(OUT, `${person.id}-${w}.jpg`));
    }
    manifest.portraits[person.id] = { widths, ratio, base: `${PUB}/${person.id}` };
    console.log(`✓ portrait ${person.id}`);
  }
}

async function fallbacks() {
  // Always provide an SVG favicon (scales emblem) — browsers that support SVG icons use it
  // only when no PNG favicon was generated from the logo.
  fs.writeFileSync(path.join(root, 'public', 'favicon.svg'), emblemSvg(64, '#c9a24a', NAVY));
  if (!manifest.og) {
    const og = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
      <rect width="1200" height="630" fill="${NAVY}"/>
      <rect x="28" y="28" width="1144" height="574" rx="18" fill="none" stroke="#c9a24a" stroke-opacity=".55"/>
      <g transform="translate(520 120) scale(2.5)">${emblemSvg(64).replace(/<\/?svg[^>]*>/g, '')}</g>
      <text x="600" y="420" text-anchor="middle" font-family="Georgia, serif" font-size="46" fill="#e9e4d6">${site.name.en.replace('&', '&amp;')}</text>
      <text x="600" y="480" text-anchor="middle" font-family="Georgia, serif" font-size="28" fill="#c9a24a">Dubai, United Arab Emirates</text></svg>`);
    await sharp(og).png().toFile(path.join(OUT, 'og.png'));
    manifest.og = `${PUB}/og.png`;
  }
}

await processLogo();
await processPortraits();
await fallbacks();
fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2));
console.log('✓ manifest written');
