import { ui, defaultLang, showDefaultLang, type Lang, type UiKey } from './ui';

/** Detect the active language from the URL pathname (/es/... → 'es'). */
export function getLangFromUrl(url: URL): Lang {
  const [, maybeLang] = url.pathname.split('/');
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
 * Prefix a root-relative path with the language segment.
 * EN (default) stays unprefixed unless `showDefaultLang` is true.
 * localizePath('/', 'es')           -> '/es/'
 * localizePath('/projects/x', 'es') -> '/es/projects/x'
 */
export function localizePath(path: string, lang: Lang): string {
  const clean = '/' + path.replace(/^\/+/, '');
  if (lang === defaultLang && !showDefaultLang) return clean;
  return `/${lang}${clean === '/' ? '' : clean}` || `/${lang}`;
}

/** The equivalent path in the "other" language, preserving the current route. */
export function alternatePath(url: URL, to: Lang): string {
  const segments = url.pathname.split('/').filter(Boolean);
  if (segments[0] in ui) segments.shift(); // drop existing lang prefix
  const rest = '/' + segments.join('/');
  return localizePath(rest === '/' ? '/' : rest, to);
}

/** Pick the correct half of a Localized<T> value. */
export function pick<T>(value: { en: T; es: T }, lang: Lang): T {
  return value[lang];
}
