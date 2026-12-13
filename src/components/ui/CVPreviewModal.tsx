import { useEffect, useState } from 'react';
import { FileDown, FileText, X } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { DEFAULT_LOCALE, LOCALE_STORAGE_KEY, getDictionary, type Locale } from '../../i18n/utils';

export function openCVPreview(): void {
  window.dispatchEvent(new CustomEvent('yr:open-cv'));
}

export default function CVPreviewModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE);

  useEffect(() => {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === 'es' || saved === 'en') {
      setLocale(saved);
    }

    const onLangChange = (e: Event) => {
      const custom = e as CustomEvent<Locale>;
      if (custom.detail === 'es' || custom.detail === 'en') {
        setLocale(custom.detail);
      }
    };

    const onOpenModal = () => setIsOpen(true);

    window.addEventListener('yr:langchange', onLangChange);
    window.addEventListener('yr:open-cv', onOpenModal);
    return () => {
      window.removeEventListener('yr:langchange', onLangChange);
      window.removeEventListener('yr:open-cv', onOpenModal);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const t = getDictionary(locale).cvModal;
  const pdfUrl = SITE_CONFIG.brand.cvPath;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) setIsOpen(false);
      }}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-md"
    >
      <div className="relative flex h-[88svh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#080A10] shadow-[0_24px_80px_rgba(0,0,0,0.85)]">
        {/* Top Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0B0E17]/90 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#0B63F6]/45 bg-[#0B63F6]/15 text-[#93C5FD]">
              <FileText className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2
                id="cv-modal-title"
                className="truncate text-sm sm:text-base font-bold text-white"
              >
                {t.title}
              </h2>
              <p className="truncate font-mono text-[11px] text-zinc-400">
                Yahir-Rivero-CV.pdf
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={pdfUrl}
              download="Yahir-Rivero-CV.pdf"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#0B63F6]/70 bg-[#0B63F6]/20 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-white transition-all duration-200 hover:scale-[1.03] hover:bg-[#0B63F6]"
            >
              <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.downloadBtn}</span>
            </a>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={t.closeAria}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 transition-colors hover:border-white/35 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Embedded PDF Viewer with Mobile Fallback */}
        <div className="relative flex-1 bg-[#050507]">
          <object
            data={`${pdfUrl}#view=FitH`}
            type="application/pdf"
            className="h-full w-full"
          >
            <iframe
              src={`${pdfUrl}#view=FitH`}
              title={t.title}
              className="h-full w-full border-0"
            >
              <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
                <FileText className="h-10 w-10 text-[#0B63F6]" aria-hidden="true" />
                <p className="max-w-md text-sm text-zinc-300">{t.fallbackHint}</p>
                <a
                  href={pdfUrl}
                  download="Yahir-Rivero-CV.pdf"
                  className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#0B63F6] px-5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(11,99,246,0.45)] transition-colors hover:bg-[#1D72FF]"
                >
                  <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.downloadBtn}</span>
                </a>
              </div>
            </iframe>
          </object>
        </div>

        {/* Mobile Direct Download Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0B0E17]/95 px-4 py-3 sm:hidden">
          <p className="text-[11px] text-zinc-400">{t.mobileHint}</p>
          <a
            href={pdfUrl}
            download="Yahir-Rivero-CV.pdf"
            className="inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#0B63F6] px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_16px_rgba(11,99,246,0.4)]"
          >
            <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.downloadBtn}</span>
          </a>
        </div>
      </div>
    </div>
  );
}