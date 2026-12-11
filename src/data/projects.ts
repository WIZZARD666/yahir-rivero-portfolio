export type ProjectType = 'system' | 'web' | 'platform' | 'mobile';

export interface ProjectItem {
  id: 'vetClinic' | 'aprendeTesting' | 'psychDept' | 'mobileApp';
  type: ProjectType;
  i18nKey: `projects.items.${'vetClinic' | 'aprendeTesting' | 'psychDept' | 'mobileApp'}`;
  accent: 'cobalt' | 'lemon';
  stack: string[];
  /** Live URL when public; omit or leave undefined for private/internal systems */
  demoUrl?: string;
  /** Display label for the external link (e.g. "clinica-veterinaria-ilel.onrender.com") */
  demoHost?: string;
  repoUrl?: string;
  /** Local screenshot path inside /public/images/ */
  imagePath: string;
  /** Optional second screenshot (e.g. dual vertical mobile screens) */
  secondaryImagePath?: string;
  metricsBadge: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'vetClinic',
    type: 'system',
    i18nKey: 'projects.items.vetClinic',
    accent: 'cobalt',
    stack: ['Python', 'FastAPI', 'Bootstrap 5', 'MySQL / MariaDB', 'Pytest', 'Locust'],
    demoUrl: 'https://clinica-veterinaria-ilel.onrender.com/',
    demoHost: 'clinica-veterinaria-ilel.onrender.com',
    repoUrl: 'https://github.com/WIZZARD666/vet-clinic-system-ejemplo',
    imagePath: '/images/Clinica.webp',
    metricsBadge: '18+ Módulos · RBAC · Pytest · Locust',
  },
  {
    id: 'aprendeTesting',
    type: 'web',
    i18nKey: 'projects.items.aprendeTesting',
    accent: 'lemon',
    stack: ['Astro', 'React', 'Tailwind CSS', 'Pytest'],
    demoUrl: 'https://aprende-testing-python.vercel.app/',
    demoHost: 'aprende-testing-python.vercel.app',
    repoUrl: 'https://github.com/WIZZARD666/aprende-testing-ejemplo',
    imagePath: '/images/Aprende.webp',
    metricsBadge: 'QA · Pytest · Interactivo',
  },
  {
    id: 'psychDept',
    type: 'system',
    i18nKey: 'projects.items.psychDept',
    accent: 'cobalt',
    stack: ['Full-Stack Web', 'Base de Datos Relacional', 'Arquitectura Modular'],
    repoUrl: 'https://github.com/WIZZARD666/sala-armas-psicologia-ejemplo',
    imagePath: '/images/Psicologia.webp',
    metricsBadge: 'Expedientes · Seguimiento · End-to-End',
  },
  {
    id: 'mobileApp',
    type: 'mobile',
    i18nKey: 'projects.items.mobileApp',
    accent: 'lemon',
    stack: ['React Native', 'TypeScript', 'FastAPI REST', 'Estado Modular'],
    repoUrl: 'https://github.com/WIZZARD666/react-native-api-app-ejemplo',
    imagePath: '/images/Aplicacion1.webp',
    secondaryImagePath: '/images/Aplicacion2.webp',
    metricsBadge: 'iOS & Android · REST Sync',
  },
];
