/*
  Formátovanie veľkých čísel zhliadnutí.
  1 240 000 → "1,2 mil." (SK) / "1.2M" (EN)
*/
import type { Lang } from '../i18n/ui';

export function formatViews(n: number, lang: Lang): string {
  if (n >= 1_000_000) {
    const v = n / 1_000_000;
    const num = trim(v);
    return lang === 'sk' ? `${num.replace('.', ',')} mil.` : `${num}M`;
  }
  if (n >= 1_000) {
    const v = n / 1_000;
    const num = trim(v);
    return lang === 'sk' ? `${num.replace('.', ',')} tis.` : `${num}K`;
  }
  return String(n);
}

/** Súčet zhliadnutí naprieč zoznamom, zaokrúhlený nadol na pekné číslo. */
export function totalViews(counts: number[]): number {
  return counts.reduce((sum, c) => sum + c, 0);
}

function trim(v: number): string {
  // Jedno desatinné miesto, bez zbytočnej nuly (1.0 → 1)
  return v >= 10 ? String(Math.round(v)) : String(Math.round(v * 10) / 10);
}
