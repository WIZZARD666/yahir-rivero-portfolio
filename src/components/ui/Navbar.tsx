import { useEffect, useState } from 'react';
import { ArrowUpRight, FileText, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { DEFAULT_LOCALE, getDictionary, type Locale } from '../../i18n/utils';
import { openCVPreview } from './CVPreviewModal';
import LanguageToggle from './LanguageToggle';

export default function Navbar() {
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<Locale>;
      if (custom.detail === 'es' || custom.detail === 'en') {
        setLocale(custom.detail);
      }
    };
    window.addEventListener('yr:langchange', handler);
    return () => window.removeEventListener('yr:langchange', handler);
  }, []);

  const t = getDictionary(locale).nav;

  const links = [
    { href: '#showcase-section', label: t.work },
    { href: '#projects-section', label: t.projects },
    { href: '#stack-section', label: t.stack },
    { href: '#about-section', label: t.about },
    { href: '#contact-section', label: t.contact },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        {/* Left Brand Pill */}
        <a
          href="#hero-section"
          className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/15 bg-[#080A10]/80 px-3.5 sm:px-4 py-2 backdrop-blur-xl transition-colors hover:border-[#0B63F6]/70"
        >
          <span className="font-mono text-xs font-bold tracking-wider text-white">
            {SITE_CONFIG.brand.shortName}
          </span>
          <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full border border-[#F5FF00]/45 bg-[#F5FF00]/12 px-1 font-mono text-[10px] font-bold leading-none text-[#F5FF00] shadow-[0_0_10px_rgba(245,255,0,0.22)]">
            {SITE_CONFIG.brand.yearBadge}
          </span>
        </a>

        {/* Center Glass Pill Navigation */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-1 rounded-full border border-white/12 bg-[#080A10]/80 px-2 py-1.5 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider text-zinc-300 transition-colors hover:bg-white/[0.08] hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Controls: ES/EN + CV + Let's Talk */}
        <div className="flex items-center gap-2">
          <LanguageToggle onLocaleChange={setLocale} />

          <button
            type="button"
            onClick={openCVPreview}
            aria-label={t.cvAria}
            className="hidden sm:inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/15 bg-[#080A10]/80 px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-200 backdrop-blur-xl transition-colors hover:border-[#0B63F6]/70 hover:text-white cursor-pointer"
          >
            <span>{t.cvLabel}</span>
            <FileText className="h-3.5 w-3.5 text-[#0B63F6]" aria-hidden="true" />
          </button>

          <a
            href="#contact-section"
            className="neon-lemon-btn hidden sm:inline-flex min-h-9 items-center gap-1.5 rounded-full px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-transform duration-200 hover:scale-[1.03]"
          >
            <span>{t.letsTalk}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex md:hidden min-h-9 min-w-9 items-center justify-center rounded-full border border-white/15 bg-[#080A10]/80 p-2 text-zinc-100 backdrop-blur-xl cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="mt-3 mx-auto max-w-7xl rounded-2xl border border-white/15 bg-[#080A10]/95 p-4 backdrop-blur-2xl md:hidden"
        >
          <ul className="flex flex-col gap-2">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-zinc-200 transition-colors hover:bg-white/[0.07] hover:text-[#F5FF00]"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2 flex items-center gap-2 border-t border-white/10">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openCVPreview();
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 py-2.5 font-mono text-xs font-semibold text-zinc-200 cursor-pointer"
              >
                <span>{t.cvLabel}</span>
                <FileText className="h-3.5 w-3.5 text-[#0B63F6]" aria-hidden="true" />
              </button>
              <a
                href="#contact-section"
                onClick={() => setMobileOpen(false)}
                className="neon-lemon-btn inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2.5 font-mono text-xs font-bold uppercase"
              >
                <span>{t.letsTalk}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
