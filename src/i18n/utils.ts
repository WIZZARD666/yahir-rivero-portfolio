import es from './es.json';
import en from './en.json';

export type Locale = 'es' | 'en';
export type Dictionary = typeof es;

export const DEFAULT_LOCALE: Locale = 'es';
export const LOCALE_STORAGE_KEY = 'yr-portfolio-lang';

export const dictionaries: Record<Locale, Dictionary> = {
  es,
  en,
};

export function getDictionary(locale: Locale = DEFAULT_LOCALE): Dictionary {
  return dictionaries[locale] ?? dictionaries[DEFAULT_LOCALE];
}

/**
 * Resolves a dot-separated key (e.g. "hero.subtitle") against a dictionary.
 */
export function resolveKey(dict: Dictionary, path: string): string {
  const parts = path.split('.');
  let current: unknown = dict;

  for (const part of parts) {
    if (current && typeof current === 'object' && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return path;
    }
  }

  return typeof current === 'string' ? current : path;
}
