# Framecraft · Bilingual film portfolio

<p><img src="./docs/stack/astro.svg" alt="Astro" height="32"> <img src="./docs/stack/typescript.svg" alt="TypeScript" height="32"> <img src="./docs/stack/tailwindcss.svg" alt="Tailwind CSS" height="32"> <img src="./docs/stack/vite.svg" alt="Vite" height="32"></p>

A static, bilingual portfolio for a video editor. Browse six projects, filter by format and switch between Slovak and English. Built with Astro, TypeScript, Tailwind CSS and a content model for Decap CMS.

**[English demo](https://surzo18.github.io/framecraft-portfolio/en/)** · [Slovenská ukážka](https://surzo18.github.io/framecraft-portfolio/) · [Mobile screenshot](screenshots/mobile.jpg)

[![English portfolio with category filters and project cards](screenshots/projects.jpg)](https://surzo18.github.io/framecraft-portfolio/en/)

Alex Vale is a fictional demo identity. The projects, metrics, prices and quotes are sample content. Embedded videos are examples from third-party providers. The demo has no active inbox, analytics configuration or hosted content editor.

## How it works

- [Content collections](src/content.config.ts) describe the project and reel fields. The [project entries](src/content/projects/) store copy in both languages.
- [Localized pages](src/pages/) build the home pages, case studies and privacy pages. [Interface strings](src/i18n/ui.ts) are shared across components.
- [Responsive thumbnails](src/components/Thumb.astro) use Astro image processing for local assets. [Video parsing](src/lib/video.ts) converts supported links for the embedded players.
- [Site settings](src/data/site.json) and [CMS fields](public/admin/config.yml) are separate from the page templates. The hosted demo omits the admin directory.

## Run locally

Use Node.js 24 and npm. Run `npm ci`, then `npm run dev`. Visit the local URL printed by Astro and open `/en/` for the English version.

```sh
npm run build
npm run preview
```

The standard build targets the root of a domain. For this GitHub project site, run `node scripts/pages.mjs` after the build to prepare a fresh `pages-output/` directory. The script adjusts static links for the project path. Publish only that directory to the Pages branch.

## Preview

<img src="screenshots/home.jpg" alt="Desktop introduction" width="70%"> <img src="screenshots/mobile.jpg" alt="Slovak mobile introduction" width="20%">
