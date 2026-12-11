import { useEffect, useState } from 'react';
import {
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  getDictionary,
  resolveKey,
  type Locale,
} from '../../i18n/utils';

interface LanguageToggleProps {
  onLocaleChange?: (locale: Locale) => void;
}

export function applyDomTranslations(locale: Locale, animate = false) {
  const dict = getDictionary(locale);
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.lang = locale;
  document.title = dict.meta.title;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', dict.meta.description);
  }

  const updateNodes = () => {
    document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (!key) return;
      const translated = resolveKey(dict, key);
      if (translated !== key) {
        el.textContent = translated;
      }
    });

    document.querySelectorAll<HTMLElement>('[data-i18n-aria]').forEach((el) => {
      const key = el.dataset.i18nAria;
      if (!key) return;
      const translated = resolveKey(dict, key);
      if (translated !== key) {
        el.setAttribute('aria-label', translated);
      }
    });

    document.querySelectorAll<HTMLImageElement>('[data-i18n-alt]').forEach((el) => {
      const key = el.dataset.i18nAlt;
      if (!key) return;
      const translated = resolveKey(dict, key);
      if (translated !== key) {
        el.alt = translated;
      }
    });
  };

  if (!animate || prefersReducedMotion) {
    updateNodes();
    return;
  }

  const nodes = document.querySelectorAll<HTMLElement>('[data-i18n]');
  nodes.forEach((el) => {
    el.style.transition = 'opacity 160ms ease';
    el.style.opacity = '0.15';
  });

  window.setTimeout(() => {
    updateNodes();
    nodes.forEach((el) => {
      el.style.opacity = '1';
    });
  }, 150);
}

export default function LanguageToggle({ onLocaleChange }: LanguageToggleProps) {
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE);

  useEffect(() => {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === 'es' || saved === 'en') {
      setLocale(saved);
      applyDomTranslations(saved);
      onLocaleChange?.(saved);
    }
  }, []);

  const toggleLocale = () => {
    const next: Locale = locale === 'es' ? 'en' : 'es';
    setLocale(next);
    window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    applyDomTranslations(next, true);
    onLocaleChange?.(next);
    window.dispatchEvent(new CustomEvent('yr:langchange', { detail: next }));
  };

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={locale === 'es' ? 'Cambiar idioma a Inglés' : 'Switch language to Spanish'}
      className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs font-medium tracking-wider text-zinc-200 transition-colors hover:border-[#FFE600]/60 hover:text-white cursor-pointer"
    >
      <span className={locale === 'es' ? 'text-[#FFE600] font-bold' : 'text-zinc-500'}>
        ES
      </span>
      <span className="text-zinc-600" aria-hidden="true">/</span>
      <span className={locale === 'en' ? 'text-[#FFE600] font-bold' : 'text-zinc-500'}>
        EN
      </span>
    </button>
  );
}
