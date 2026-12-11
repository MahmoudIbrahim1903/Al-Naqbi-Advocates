# Abdullah Al Naqbi Advocates & Legal Consultants — website

مؤسسة عبدالله النقبي للمحاماة والاستشارات القانونية

A static, multilingual one-page site in 7 languages. Arabic is the default at `/`. The others are English `/en/`, French `/fr/`, Russian `/ru/`, Hindi `/hi/`, Urdu `/ur/` and Persian `/fa/`. Arabic, Urdu and Persian are right-to-left. A language menu in the header switches between them and keeps the visitor on the same section. It is built with [Astro](https://astro.build) and uses no backend, database or paid APIs.

## Run and build

Requires Node.js 20 or newer.

```bash
npm install
npm run dev       # local dev server at http://localhost:4321
npm run build     # processes images, then writes the static site to dist/
npm run preview   # serves dist/ locally to check the build
```

`npm run images` runs only the image step. `dev` and `build` run it automatically.

## Where to edit things

**Almost everything lives in one file: [`src/site.config.mjs`](src/site.config.mjs).**

| What | Where in `site.config.mjs` |
|---|---|
| Phone numbers (with labels) | `contact.phones` — `tel` is the dialable number, `display` is what visitors see |
| Extra phone number (coming later) | `contact.thirdPhone` — leave `""` to hide it |
| Emails | `contact.emails` |
| WhatsApp number and pre-filled messages | `contact.whatsapp` (digits only, e.g. `971589808955`), `contact.whatsappMessage` |
| Address and map location (lat/long) | `contact.address`, `contact.geo` |
| Facebook and Instagram | `social.facebook`, `social.instagram` — an empty `""` hides the icon |
| Services (add more by adding an object) | `services` |
| Team members | `team` (names, roles, phones, email, alt text, photo crop) |
| Languages (order, menu label, direction) | `languages` — the first one is the default at `/` |
| All page wording, per language | `text.ar`, `text.en`, `text.fr`, `text.ru`, `text.hi`, `text.ur`, `text.fa` |
| Live domain (canonical URLs, sitemap, share image) | `url` — **set this before going live** |
| Logo style | `logoMode`: `'transparent'` (cut-out) or `'panel'` (logo on a dark rounded panel) |

Any empty value is not rendered, so you never get a dead icon or a blank row.

Every translatable value (service titles, team roles, phone labels, address…) is an object with one entry per language code. When you add a service or a team member, fill in all 7 languages.

**Fonts per script:** Urbanist (English, French, Latin text in Hindi), Manrope (Russian), Noto Sans Devanagari (Hindi), Cairo (Arabic), Vazirmatn (Persian), Noto Nastaliq Urdu (Urdu). They are self-hosted through `@fontsource`, and a page downloads only the fonts it uses.

## Images

Put the client's original files in `assets/source/` with these exact names:

| File | Used for |
|---|---|
| `logo.jpg` | header, hero, footer, favicons, the social share image (`og.png`) |
| `abdalla.jpg` | team card portrait |
| `mohi.jpg` | team card portrait |

Then run `npm run images` (or just `npm run dev` / `npm run build`). The script in `scripts/process-images.mjs` does the following:

- removes the white background around the logo to make a transparent cut-out. It also writes a dark-panel version, which you get by setting `logoMode: 'panel'`.
- crops each portrait to its face-in-arch area. You can change the crop per person with `team[].crop` (fractions of the image's width and height).
- writes WebP and JPG/PNG files at several sizes into `public/images/generated/`, along with the favicons and the 1200×630 share image.

If a file is missing, the site still builds. It shows a gold scales-of-justice emblem in its place.

`business-cards.jpg` and `glass-sticker.png` are style references only and are not used on the site.

## Deploy

The output is plain static files in `dist/`, so any static host works.

- **Cloudflare Pages / Netlify:** connect the repo, set the build command to `npm run build` and the output folder to `dist`.
- **GitHub Pages:** build, then publish the `dist/` folder (for example with the `withastro/action` GitHub Action).
- **Shared hosting (cPanel etc.):** run `npm run build` locally, then upload the *contents* of `dist/` to `public_html/`.

After you set the real domain in `site.config.mjs` → `url`, rebuild so the canonical links, sitemap and share-image URLs are correct.

## QA helpers

```bash
npm run build && npm run preview          # terminal 1
node scripts/screenshots.mjs screenshots  # terminal 2: every language at 320/390/768/1280 px (LANGS=ar,en to limit)
```

The screenshot script also reports any horizontal overflow and whether the hero WhatsApp button is visible without scrolling. Lighthouse: `npx lighthouse http://localhost:4321/ --form-factor=mobile`.

## Project structure

```
assets/source/          client originals (logo.jpg, abdalla.jpg, mohi.jpg)
scripts/
  process-images.mjs    image pipeline (cut-out, crops, WebP, favicons, OG image)
  screenshots.mjs       QA screenshots
src/
  site.config.mjs       ← languages, contact data, links, services, team, all text
  components/Page.astro the one-page layout (header, hero, sections, footer, floating WhatsApp)
  components/Icon.astro inline SVG icons
  components/Logo.astro, Portrait.astro
  layouts/Base.astro    <head>: SEO, hreflang, Open Graph, JSON-LD, fonts
  pages/index.astro     Arabic page  (/)
  pages/[lang]/index.astro  every other language (/en/, /fr/, /ru/, /hi/, /ur/, /fa/)
  pages/robots.txt.ts, site.webmanifest.ts
  styles/global.css     design tokens and all styles (CSS logical properties for RTL/LTR)
```
