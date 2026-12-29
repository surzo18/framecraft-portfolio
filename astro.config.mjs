// @ts-check
import { defineConfig } from 'astro/config';
import { readFileSync } from 'node:fs';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Doména sa berie zo súboru nastavení (src/data/site.json → "domain").
// Používa sa pre SEO, sitemap a Open Graph. Zmeň ju tam (alebo v /admin).
const site = JSON.parse(
  readFileSync(new URL('./src/data/site.json', import.meta.url), 'utf-8')
);
const SITE = site.domain || 'https://example.com';

// https://astro.build/config
export default defineConfig({
  site: SITE,
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'sk',
    locales: ['sk', 'en'],
    routing: {
      prefixDefaultLocale: false, // slovenčina bez prefixu (/), angličtina na /en
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'sk',
        locales: { sk: 'sk-SK', en: 'en-US' },
      },
    }),
  ],
  vite: {
    // JSDoc cast kvôli neškodnému konfliktu Vite typov medzi balíkmi
    // (Astro má vlastnú kópiu Vite). Build aj beh fungujú správne.
    plugins: [/** @type {any} */ (tailwindcss())],
  },
});
