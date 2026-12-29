/*
  ──────────────────────────────────────────────────────────────
  AGNOSTICKÝ PARSER VIDEO ODKAZOV
  Z jedného `videoUrl` (Vimeo alebo YouTube) vyrobí embed URL pre
  prehrávač. Vďaka tomu stačí pri projekte vložiť obyčajný odkaz.
  Podporuje aj súkromné Vimeo odkazy s hashom (vimeo.com/ID/HASH).
  ──────────────────────────────────────────────────────────────
*/
export type VideoProvider = 'vimeo' | 'youtube' | 'unknown';

export interface ParsedVideo {
  provider: VideoProvider;
  /** URL vhodná priamo do <iframe src> */
  embedUrl: string;
}

const YT_PARAMS = 'rel=0&modestbranding=1&playsinline=1';
const VIMEO_PARAMS = 'dnt=1&title=0&byline=0&portrait=0';

export function parseVideoUrl(rawUrl: string, autoplay = false): ParsedVideo {
  let url: URL;
  try {
    url = new URL(rawUrl);
  } catch {
    return { provider: 'unknown', embedUrl: rawUrl };
  }

  const host = url.hostname.replace(/^www\./, '');

  // ── YouTube ──
  if (host === 'youtube.com' || host === 'm.youtube.com') {
    const id = url.searchParams.get('v') ?? url.pathname.split('/').pop() ?? '';
    return youtube(id, autoplay);
  }
  if (host === 'youtu.be') {
    return youtube(url.pathname.slice(1), autoplay);
  }

  // ── Vimeo ──
  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const parts = url.pathname.split('/').filter(Boolean);
    const id = parts.find((p) => /^\d+$/.test(p)) ?? '';
    // Súkromný hash je druhý segment (vimeo.com/123456/abcdef)
    const idIndex = parts.indexOf(id);
    const hash = parts[idIndex + 1];
    return vimeo(id, hash, autoplay);
  }

  return { provider: 'unknown', embedUrl: rawUrl };
}

/**
 * Embed URL pre TICHÉ slučkové video na pozadí (hero).
 * Vimeo: chromeless `background=1`. YouTube: mute+loop bez ovládania.
 */
export function parseBackgroundUrl(rawUrl: string): ParsedVideo {
  let url: URL;
  try {
    url = new URL(rawUrl);
  } catch {
    return { provider: 'unknown', embedUrl: rawUrl };
  }
  const host = url.hostname.replace(/^www\./, '');

  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const parts = url.pathname.split('/').filter(Boolean);
    const id = parts.find((p) => /^\d+$/.test(p)) ?? '';
    const hash = parts[parts.indexOf(id) + 1];
    const h = hash ? `&h=${hash}` : '';
    return {
      provider: 'vimeo',
      embedUrl: `https://player.vimeo.com/video/${id}?background=1&muted=1&autopause=0&loop=1&dnt=1${h}`,
    };
  }

  let id = '';
  if (host === 'youtu.be') id = url.pathname.slice(1);
  else if (host.endsWith('youtube.com'))
    id = url.searchParams.get('v') ?? url.pathname.split('/').pop() ?? '';

  if (id) {
    return {
      provider: 'youtube',
      embedUrl: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&disablekb=1`,
    };
  }
  return { provider: 'unknown', embedUrl: rawUrl };
}

function youtube(id: string, autoplay: boolean): ParsedVideo {
  const auto = autoplay ? '&autoplay=1' : '';
  return {
    provider: 'youtube',
    embedUrl: `https://www.youtube-nocookie.com/embed/${id}?${YT_PARAMS}${auto}`,
  };
}

function vimeo(id: string, hash: string | undefined, autoplay: boolean): ParsedVideo {
  const h = hash ? `&h=${hash}` : '';
  const auto = autoplay ? '&autoplay=1' : '';
  return {
    provider: 'vimeo',
    embedUrl: `https://player.vimeo.com/video/${id}?${VIMEO_PARAMS}${h}${auto}`,
  };
}
