// QA helper: full-page screenshots of every language at several widths (LANGS=ar,en to limit).
// Usage: npm run build && npm run preview  (in another terminal), then: node scripts/screenshots.mjs [outDir]
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import { site, langPath } from '../src/site.config.mjs';

const BASE = process.env.BASE_URL || 'http://localhost:4321';
const OUT = process.argv[2] || 'screenshots';
const CHROME = process.env.CHROME_PATH || ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => fs.existsSync(p));
const widths = (process.env.WIDTHS || '320,390,768,1280').split(',').map(Number);
fs.mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
const page = await browser.newPage();
await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
const langs = process.env.LANGS ? process.env.LANGS.split(',') : site.languages.map((l) => l.code);
for (const [lang, path] of langs.map((c) => [c, langPath(c)])) {
  for (const w of widths) {
    await page.setViewport({ width: w, height: w < 700 ? 844 : 900, deviceScaleFactor: 1 });
    await page.goto(BASE + path, { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    const waVisible = await page.evaluate(() => {
      const r = document.querySelector('.hero__ctas .btn--wa').getBoundingClientRect();
      return r.bottom <= window.innerHeight;
    });
    await page.screenshot({ path: `${OUT}/${lang}-${w}-fold.png` });
    await page.screenshot({ path: `${OUT}/${lang}-${w}-full.png`, fullPage: true });
    console.log(`${lang} @${w}px  horizontal overflow: ${overflow}px  hero WhatsApp above fold: ${waVisible}`);
  }
}
await browser.close();
