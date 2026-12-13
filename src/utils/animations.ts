import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

/**
 * Pre-decodes images during browser idle time so scrolling into
 * heavy .webp project cards never stalls the main thread.
 */
function warmUpImages(): void {
  const decodeQueue = () => {
    const images = Array.from(document.querySelectorAll<HTMLImageElement>('img[src]')).filter(
      (img) => typeof img.decode === 'function' && (img.src.endsWith('.webp') || img.complete)
    );

    let idx = 0;
    const step = () => {
      if (idx >= images.length) return;
      const img = images[idx++];
      img
        .decode()
        .catch(() => {})
        .finally(() => {
          if (idx < images.length) {
            if (typeof window.requestIdleCallback === 'function') {
              window.requestIdleCallback(step, { timeout: 1000 });
            } else {
              globalThis.setTimeout(step, 32);
            }
          }
        });
    };

    step();
  };

  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(decodeQueue, { timeout: 2000 });
  } else {
    globalThis.setTimeout(decodeQueue, 400);
  }
}

/**
 * Initializes smooth GPU-accelerated GSAP + ScrollTrigger entrance animations.
 */
export function initPortfolioAnimations(): () => void {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heroItems = gsap.utils.toArray<HTMLElement>('[data-gsap-hero]');
  const revealItems = gsap.utils.toArray<HTMLElement>('[data-gsap-reveal]');
  const grids = gsap.utils.toArray<HTMLElement>('[data-gsap-grid]');

  if (prefersReducedMotion) {
    gsap.set([...heroItems, ...revealItems, '[data-gsap-stagger]'], {
      opacity: 1,
      y: 0,
      clearProps: 'all',
    });
    return () => {};
  }

  warmUpImages();

  const isMobile = window.innerWidth < 768;
  const startTrigger = isMobile ? 'top 92%' : 'top 90%';
  const revealOffsetY = isMobile ? 14 : 16;
  const cardOffsetY = isMobile ? 14 : 18;
  const animDuration = isMobile ? 0.5 : 0.55;
  const foldThreshold = isMobile ? 0.92 : 0.94;

  const ctx = gsap.context(() => {
    // Immediate Hero entrance
    if (heroItems.length) {
      gsap.fromTo(
        heroItems,
        { y: isMobile ? 14 : 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: isMobile ? 0.5 : 0.65,
          stagger: isMobile ? 0.05 : 0.07,
          ease: 'power2.out',
          force3D: true,
        }
      );
    }

    // Section headers: smooth, early GPU entrance
    revealItems.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const isBelowFold = rect.top > window.innerHeight * foldThreshold;
      if (isBelowFold) {
        gsap.set(el, { y: revealOffsetY, opacity: 0, force3D: true });
      }

      ScrollTrigger.create({
        trigger: el,
        start: startTrigger,
        once: true,
        onEnter: () => {
          gsap.to(el, {
            y: 0,
            opacity: 1,
            duration: animDuration,
            ease: 'power2.out',
            force3D: true,
            overwrite: 'auto',
          });
        },
      });
    });

    // Card grids: per-card progressive trigger on mobile, staggered batch on desktop
    grids.forEach((grid) => {
      const cards = grid.querySelectorAll<HTMLElement>('[data-gsap-stagger]');
      if (!cards.length) return;

      if (isMobile) {
        cards.forEach((card) => {
          const rect = card.getBoundingClientRect();
          if (rect.top > window.innerHeight * foldThreshold) {
            gsap.set(card, { y: cardOffsetY, opacity: 0, force3D: true });
          }

          ScrollTrigger.create({
            trigger: card,
            start: startTrigger,
            once: true,
            onEnter: () => {
              gsap.to(card, {
                y: 0,
                opacity: 1,
                duration: animDuration,
                ease: 'power2.out',
                force3D: true,
                overwrite: 'auto',
              });
            },
          });
        });
        return;
      }

      const rect = grid.getBoundingClientRect();
      const isBelowFold = rect.top > window.innerHeight * foldThreshold;
      if (isBelowFold) {
        gsap.set(cards, { y: cardOffsetY, opacity: 0, force3D: true });
      }

      ScrollTrigger.create({
        trigger: grid,
        start: startTrigger,
        once: true,
        onEnter: () => {
          gsap.to(cards, {
            y: 0,
            opacity: 1,
            duration: animDuration,
            stagger: 0.06,
            ease: 'power2.out',
            force3D: true,
            overwrite: 'auto',
          });
        },
      });
    });
  });

  const refreshTriggers = () => ScrollTrigger.refresh();
  window.addEventListener('load', refreshTriggers, { once: true });
  document.fonts?.ready.then(refreshTriggers);

  return () => {
    window.removeEventListener('load', refreshTriggers);
    ctx.revert();
  };
}

/**
 * Updates --mouse-x and --mouse-y CSS variables on [data-spotlight] cards
 * via requestAnimationFrame for smooth radial spotlight hover feedback.
 */
export function initCardSpotlight(): () => void {
  if (typeof window === 'undefined' || !window.matchMedia('(pointer: fine)').matches) {
    return () => {};
  }

  const cards = document.querySelectorAll<HTMLElement>('[data-spotlight]');
  const cleanups: Array<() => void> = [];

  cards.forEach((card) => {
    let rafId = 0;
    const onMove = (e: PointerEvent) => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
        rafId = 0;
      });
    };

    card.addEventListener('pointermove', onMove, { passive: true });
    cleanups.push(() => {
      if (rafId) window.cancelAnimationFrame(rafId);
      card.removeEventListener('pointermove', onMove);
    });
  });

  return () => cleanups.forEach((fn) => fn());
}