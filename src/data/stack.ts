export interface StackCategory {
  id: 'backend' | 'database' | 'frontend' | 'qa';
  i18nTitleKey: `stack.categories.${'backend' | 'database' | 'frontend' | 'qa'}`;
  accent: 'cobalt' | 'lemon';
  items: string[];
}

export const STACK_CATEGORIES: StackCategory[] = [
  {
    id: 'backend',
    i18nTitleKey: 'stack.categories.backend',
    accent: 'cobalt',
    items: ['Python', 'FastAPI', 'PHP', 'Arquitectura REST'],
  },
  {
    id: 'database',
    i18nTitleKey: 'stack.categories.database',
    accent: 'lemon',
    items: [
      'MySQL',
      'MariaDB',
      'PostgreSQL',
      'SQL',
      'Procedimientos Almacenados y Triggers',
    ],
  },
  {
    id: 'frontend',
    i18nTitleKey: 'stack.categories.frontend',
    accent: 'cobalt',
    items: [
      'Astro',
      'React',
      'React Native (Desarrollo Móvil)',
      'JavaScript',
      'Tailwind CSS',
      'Bootstrap 5',
    ],
  },
  {
    id: 'qa',
    i18nTitleKey: 'stack.categories.qa',
    accent: 'lemon',
    items: ['Pytest', 'Locust', 'Postman', 'Git & GitHub'],
  },
];
