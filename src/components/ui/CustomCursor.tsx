import { useEffect, useRef, useState } from 'react';
import { DEFAULT_LOCALE, LOCALE_STORAGE_KEY, type Locale } from '../../i18n/utils';

export default function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<string>('');
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReducedMotion) return;

    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === 'es' || saved === 'en') setLocale(saved);

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }
    };

    const onOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest(
        'a, button, [data-cursor-label]'
      ) as HTMLElement | null;

      if (!target) {
        setHovering(false);
        setLabel('');
        return;
      }

      setHovering(true);
      const explicitLabel = target.getAttribute('data-cursor-label');
      if (explicitLabel) {
        setLabel(explicitLabel);
      } else if (target.tagName === 'A' && target.getAttribute('target') === '_blank') {
        setLabel(locale === 'es' ? 'VER' : 'VIEW');
      } else if (target.classList.contains('carousel-3d-card')) {
        setLabel(locale === 'es' ? 'EXPLORAR' : 'EXPLORE');
      } else {
        setLabel('');
      }
    };

    const onLang = (e: Event) => {
      const custom = e as CustomEvent<Locale>;
      if (custom.detail === 'es' || custom.detail === 'en') {
        setLocale(custom.detail);
      }
    };

    const render = () => {
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(render);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    window.addEventListener('yr:langchange', onLang);
    rafId = window.requestAnimationFrame(render);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseover', onOver);
      window.removeEventListener('yr:langchange', onLang);
    };
  }, [locale]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Inertial Outer Ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border transition-[width,height,border-color,background-color] duration-200 ${
          hovering
            ? 'h-12 w-12 border-[#F5FF00] bg-[#F5FF00]/12 shadow-[0_0_20px_rgba(245,255,0,0.35)]'
            : 'h-8 w-8 border-[#0B63F6]/80 bg-[#0B63F6]/5 shadow-[0_0_16px_rgba(11,99,246,0.28)]'
        }`}
      >
        {label && (
          <span className="font-mono text-[9px] font-bold tracking-widest text-[#F5FF00]">
            {label}
          </span>
        )}
      </div>

      {/* Crisp Center Dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-150 ${
          label ? 'opacity-0' : 'opacity-100'
        } h-1.5 w-1.5 bg-[#F5FF00] shadow-[0_0_8px_#F5FF00]`}
      />
    </div>
  );
}
