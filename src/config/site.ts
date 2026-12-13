export interface SocialLink {
  id: 'github' | 'linkedin' | 'instagram' | 'tiktok';
  label: string;
  handle: string;
  url: string;
}

export const SITE_CONFIG = {
  brand: {
    name: 'Yahir Rivero',
    shortName: 'Yahir R.',
    yearBadge: '6',
    initials: 'YR',
    portraitPath: '/images/Yahir2.webp',
    cvPath: '/cv/Yahir-Rivero-CV.pdf',
  },
  contact: {
    email: 'yahirmosq0606@gmail.com',
    location: 'Venezuela · Remoto',
    locationEn: 'Venezuela · Remote',
  },
  seo: {
    defaultTitle: 'Yahir Rivero — Full-Stack Developer & QA Engineer',
    descriptionEs:
      'Portafolio profesional de Yahir Rivero: TSU en Informática, estudiante de Ingeniería en Informática, Desarrollador Full-Stack y especialista en QA, testing y seguridad.',
    descriptionEn:
      'Professional portfolio of Yahir Rivero: IT Associate & Computer Engineering student, Full-Stack Developer, and QA, testing & security specialist.',
  },
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@WIZZARD666',
      url: 'https://github.com/WIZZARD666',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'in/yahir-rivero',
      url: 'https://linkedin.com/in/yahir-rivero-ejemplo',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@yahir.dev',
      url: 'https://instagram.com/yahir.dev.ejemplo',
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      handle: '@yahir.code',
      url: 'https://tiktok.com/@yahir.code.ejemplo',
    },
  ] satisfies SocialLink[],
} as const;

export const GITHUB_URL =
  SITE_CONFIG.socials.find((s) => s.id === 'github')?.url ?? 'https://github.com/WIZZARD666';
