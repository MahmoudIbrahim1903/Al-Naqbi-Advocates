import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/site.config.mjs';

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: site.languages[0].code,
        locales: Object.fromEntries(site.languages.map((l) => [l.code, l.code])),
      },
    }),
  ],
});
