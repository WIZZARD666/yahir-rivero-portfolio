import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

/**
 * Pre-decodes lazy images during browser idle time so scrolling into
 * heavy project cards never stalls the main thread.
 */
function warmUpImages(): void {
  const decodeAll = () => {
    const images = document.querySelectorAll<HTMLImageElement>('img[src]');
    images.forEach((img) => {
      if (img.src && !img.complete && typeof img.decode === 'function') {
        img.decode().catch(() => {});
      }
    });
  };

  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(decodeAll, { timeout: 2000 });
  } else {
    globalThis.setTimeout(decodeAll, 600);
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

  const ctx = gsap.context(() => {
    // Immediate Hero entrance
    if (heroItems.length) {
      gsap.fromTo(
        heroItems,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.07,
          ease: 'power2.out',
          force3D: true,
        }
      );
    }

    // Section headers: smooth, early GPU entrance
    revealItems.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const isBelowFold = rect.top > window.innerHeight * 0.94;
      if (isBelowFold) {
        gsap.set(el, { y: 16, opacity: 0, force3D: true });
      }

      ScrollTrigger.create({
        trigger: el,
        start: 'top 90%',
        once: true,
        onEnter: () => {
          gsap.to(el, {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power2.out',
            force3D: true,
            overwrite: 'auto',
          });
        },
      });
    });

    // Staggered card grids
    grids.forEach((grid) => {
      const cards = grid.querySelectorAll<HTMLElement>('[data-gsap-stagger]');
      if (!cards.length) return;

      const rect = grid.getBoundingClientRect();
      const isBelowFold = rect.top > window.innerHeight * 0.94;
      if (isBelowFold) {
        gsap.set(cards, { y: 18, opacity: 0, force3D: true });
      }

      ScrollTrigger.create({
        trigger: grid,
        start: 'top 90%',
        once: true,
        onEnter: () => {
          gsap.to(cards, {
            y: 0,
            opacity: 1,
            duration: 0.55,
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