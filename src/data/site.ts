/*
  ──────────────────────────────────────────────────────────────
  CENTRÁLNE NASTAVENIA WEBU
  Hodnoty sa editujú v admin paneli (/admin → Nastavenia webu)
  alebo priamo v súbore `site.json` v tomto priečinku.
  ──────────────────────────────────────────────────────────────
*/
import siteData from './site.json';

export const site = siteData;
export type SiteConfig = typeof site;
