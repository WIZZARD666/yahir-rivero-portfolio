import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../../data/projects';
import { DEFAULT_LOCALE, getDictionary, type Locale } from '../../i18n/utils';

export default function ProjectCarousel3D() {
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE);
  const [paused, setPaused] = useState(false);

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

  const dict = getDictionary(locale);
  const slides: ProjectItem[] = [...PROJECTS, ...PROJECTS, ...PROJECTS];

  return (
    <div className="relative">
      {/* Accessible Pause/Play control (WCAG 2.2.2) */}
      <div className="mx-auto mb-6 flex max-w-7xl justify-end px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          className="inline-flex min-h-9 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 font-mono text-xs text-zinc-200 backdrop-blur-md transition-colors hover:border-[#F5FF00]/70 hover:text-white cursor-pointer"
        >
          {paused ? (
            <>
              <Play className="h-3.5 w-3.5 text-[#F5FF00]" aria-hidden="true" />
              <span>{dict.showcase.playLabel}</span>
            </>
          ) : (
            <>
              <Pause className="h-3.5 w-3.5 text-[#0B63F6]" aria-hidden="true" />
              <span>{dict.showcase.pauseLabel}</span>
            </>
          )}
        </button>
      </div>

      {/* 3D Perspective Stage */}
      <div
        className="carousel-3d-viewport relative overflow-hidden py-6"
        style={{ perspective: '1200px' }}
      >
        {/* Edge Fade Masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-28 bg-gradient-to-r from-[#050507] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-28 bg-gradient-to-l from-[#050507] to-transparent"
        />

        <div
          className={`carousel-3d-track flex w-max gap-6 sm:gap-8 ${
            paused ? 'is-paused' : ''
          }`}
        >
          {slides.map((project, idx) => {
            const itemDict = dict.projects.items[project.id];
            const typeLabel = dict.projects.types[project.type];
            const isCobalt = project.accent === 'cobalt';
            const cardHref = project.demoUrl ?? '#projects-section';
            const isExternal = Boolean(project.demoUrl);

            return (
              <a
                key={`${project.id}-${idx}`}
                href={cardHref}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                className="carousel-3d-card group relative flex w-[280px] sm:w-[360px] shrink-0 flex-col justify-between rounded-2xl border border-white/15 bg-[#0B0E17]/90 p-5 backdrop-blur-xl transition-all duration-300 hover:border-[#F5FF00]/75 hover:shadow-[0_0_28px_rgba(245,255,0,0.2)]"
              >
                {/* Visual Preview Frame */}
                <div className="relative mb-4 aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#06080F]">
                  {project.secondaryImagePath ? (
                    <div className="flex h-full w-full items-center justify-center gap-3 bg-[radial-gradient(circle_at_30%_25%,rgba(11,99,246,0.28),transparent_60%),radial-gradient(circle_at_80%_80%,rgba(245,255,0,0.16),transparent_60%)] p-3">
                      <div className="h-full aspect-[9/19] overflow-hidden rounded-[12px] border border-white/20 bg-black p-0.5 shadow-lg">
                        <img
                          src={project.imagePath}
                          alt={`${itemDict.title} — 1`}
                          loading="lazy"
                          className="h-full w-full rounded-[10px] object-cover"
                        />
                      </div>
                      <div className="h-full aspect-[9/19] overflow-hidden rounded-[12px] border border-white/20 bg-black p-0.5 shadow-lg">
                        <img
                          src={project.secondaryImagePath}
                          alt={`${itemDict.title} — 2`}
                          loading="lazy"
                          className="h-full w-full rounded-[10px] object-cover"
                        />
                      </div>
                    </div>
                  ) : (
                    <img
                      src={project.imagePath}
                      alt={itemDict.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}

                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/75 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-widest text-white backdrop-blur-md">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isCobalt ? 'bg-[#0B63F6]' : 'bg-[#F5FF00]'
                      }`}
                    />
                    {typeLabel}
                  </span>
                </div>

                {/* Card Copy */}
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    {itemDict.category}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-white group-hover:text-[#F5FF00] transition-colors line-clamp-1">
                    {itemDict.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-zinc-400 line-clamp-1">
                    {project.metricsBadge}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
