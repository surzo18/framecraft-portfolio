import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/*
  ──────────────────────────────────────────────────────────────
  KOLEKCIA PROJEKTOV
  Každý projekt = jeden súbor v src/content/projects/.
  Upravovať sa dá ručne alebo cez admin panel (/admin).

  videoUrl: vlož odkaz na Vimeo ALEBO YouTube — web rozpozná
  platformu automaticky.
  ──────────────────────────────────────────────────────────────
*/

/** Dvojjazyčný textový blok */
const localized = z.object({
  sk: z.string(),
  en: z.string(),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    /** Názov projektu (SK/EN) */
    title: localized,
    /** Klient alebo značka */
    client: z.string().default(''),
    /** Tvoja rola na projekte (SK/EN) */
    role: localized,
    /** Kategória — používa sa na filtrovanie v portfóliu */
    category: z.enum(['commercial', 'music', 'documentary', 'wedding', 'social']),
    /** Rok realizácie */
    year: z.number(),
    /** Odkaz na video: Vimeo alebo YouTube */
    videoUrl: z.string().url(),
    /** Náhľadový obrázok (cesta v /public, napr. /images/projects/x.jpg) */
    thumbnail: z.string(),
    /** Krátky popis pre detail / SEO (SK/EN) */
    description: localized,
    /** Zvýrazniť ako hlavnú prácu */
    featured: z.boolean().default(false),
    /** Poradie zobrazenia (nižšie = skôr) */
    order: z.number().default(99),

    /* ── Prípadová štúdia (voliteľné — zobrazia sa na detaile projektu) ── */
    /** Zadanie / výzva */
    challenge: localized.optional(),
    /** Prístup / riešenie */
    approach: localized.optional(),
    /** Výsledok */
    result: localized.optional(),
    /** Merateľné výsledky (napr. 1,2 mil. zhliadnutí) */
    metrics: z
      .array(z.object({ value: z.string(), label: localized }))
      .default([]),
  }),
});

/*
  ──────────────────────────────────────────────────────────────
  KOLEKCIA REELS / KRÁTKE FORMÁTY (vertikálne 9:16)
  Showcase krátkych videí so social proof — počtom zhliadnutí.
  ──────────────────────────────────────────────────────────────
*/
const reels = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/reels' }),
  schema: z.object({
    /** Názov / popis reelu (SK/EN) */
    title: localized,
    /** Platforma — pre odznak a ikonu */
    platform: z.enum(['instagram', 'tiktok', 'youtube']),
    /** Počet zhliadnutí (číslo, napr. 2400000) */
    views: z.number(),
    /** Odkaz na video (vertikálne) — Vimeo alebo YouTube */
    videoUrl: z.string().url(),
    /** Náhľad 9:16 (cesta v /public) */
    thumbnail: z.string(),
    /** Poradie zobrazenia (nižšie = skôr) */
    order: z.number().default(99),
  }),
});

export const collections = { projects, reels };

/** Platformy a ich štítky. */
export const platformLabels = {
  instagram: 'Instagram',
  tiktok: 'TikTok',
  youtube: 'YouTube Shorts',
} as const;

export type Platform = keyof typeof platformLabels;

/** Kategórie a ich preklady pre filtre v portfóliu. */
export const categoryLabels = {
  commercial: { sk: 'Reklama', en: 'Commercial' },
  music: { sk: 'Hudobné video', en: 'Music video' },
  documentary: { sk: 'Dokument', en: 'Documentary' },
  wedding: { sk: 'Svadba', en: 'Wedding' },
  social: { sk: 'Sociálne siete', en: 'Social' },
} as const;

export type Category = keyof typeof categoryLabels;
