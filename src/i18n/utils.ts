import { ui, defaultLang, showDefaultLang, type Lang, type UiKey } from './ui';

// Astro injects the configured `base` here: '/' for a root deploy, '/portfolio/'
// for the GitHub Pages project site. Normalized to no trailing slash below.
const RAW_BASE = import.meta.env.BASE_URL || '/';
const BASE = RAW_BASE.replace(/\/+$/, ''); // '' for root, '/portfolio' otherwise

/** Prefix a root-relative app path with the deployment base. */
export function withBase(path: string): string {
  const clean = '/' + path.replace(/^\/+/, '');
  return clean === '/' ? `${BASE}/` : `${BASE}${clean}`;
}

/**
 * Remove the deployment base from a pathname so language detection works the
 * same whether or not `Astro.url.pathname` includes the base.
 */
function stripBase(pathname: string): string {
  let p = pathname;
  if (BASE && (p === BASE || p.startsWith(`${BASE}/`))) p = p.slice(BASE.length);
  return p.startsWith('/') ? p : `/${p}`;
}

/** Detect the active language from the URL pathname (/es/... → 'es'). */
export function getLangFromUrl(url: URL): Lang {
  const [, maybeLang] = stripBase(url.pathname).split('/');
  if (maybeLang in ui) return maybeLang as Lang;
  return defaultLang;
}

/** Returns a translator bound to `lang`, falling back to the default language. */
export function useTranslations(lang: Lang) {
  return function t(key: UiKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/**
 * Localized, base-prefixed href for an internal route.
 * EN (default) stays unprefixed by language unless `showDefaultLang` is true.
 * localizePath('/', 'es')           -> '/portfolio/es'
 * localizePath('/projects/x', 'en') -> '/portfolio/projects/x'
 */
export function localizePath(path: string, lang: Lang): string {
  const clean = '/' + path.replace(/^\/+/, '');
  const localized =
    lang === defaultLang && !showDefaultLang ? clean : `/${lang}${clean === '/' ? '' : clean}`;
  return withBase(localized);
}

/** The equivalent path in the "other" language, preserving the current route. */
export function alternatePath(url: URL, to: Lang): string {
  const segments = stripBase(url.pathname).split('/').filter(Boolean);
  if (segments[0] in ui) segments.shift(); // drop existing lang prefix
  const rest = '/' + segments.join('/');
  return localizePath(rest === '/' ? '/' : rest, to);
}

/** Pick the correct half of a Localized<T> value. */
export function pick<T>(value: { en: T; es: T }, lang: Lang): T {
  return value[lang];
}
