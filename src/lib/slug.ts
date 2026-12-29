/*
  Slug a URL detailu projektu.
  Z id súboru (napr. "01-nocturne") spraví pekný slug ("nocturne")
  a zostaví jazykovo správnu adresu detailu.
*/
import type { Lang } from '../i18n/ui';

export function projectSlug(id: string): string {
  return id.replace(/^\d+-/, '');
}

export function projectUrl(id: string, lang: Lang): string {
  const slug = projectSlug(id);
  return lang === 'sk' ? `/praca/${slug}` : `/en/work/${slug}`;
}
