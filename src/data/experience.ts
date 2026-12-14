import type { ExperienceItem } from '../lib/types';

/**
 * Timeline-only roles (no dedicated case-study pages). Ordered most-recent first.
 * `null` fields render a visible TODO marker. Do not invent titles or metrics.
 */
export const experience: ExperienceItem[] = [
  {
    company: 'ConvesioConvert',
    role: null, // TODO: confirm job title
    dates: 'Jan 2025 – Oct 2025',
    location: null,
    description: {
      en: 'React.js / Node.js marketing automation app: abandoned-cart recovery, bulk campaigns, Zapier integration and Sentry monitoring.',
      es: 'App de automatización de marketing en React.js / Node.js: recuperación de carritos abandonados, campañas masivas, integración con Zapier y monitoreo con Sentry.',
    },
  },
  {
    company: 'AgencyOps',
    role: null, // TODO: confirm job title
    dates: 'Apr 2024 – Jan 2025',
    location: null,
    description: {
      en: 'Migration from React to Laravel + Filament; Single Sign-On with Auth0 across three apps.',
      es: 'Migración de React a Laravel + Filament; Single Sign-On con Auth0 en tres aplicaciones.',
    },
  },
  {
    company: null,
    role: { en: 'Customer Support Engineer II', es: 'Ingeniero de Soporte al Cliente II' },
    dates: 'Feb 2024 – Apr 2024',
    location: null,
    description: {
      en: 'L2 hosting support: site migrations, PHP upgrades, Rancher and AWS.',
      es: 'Soporte de hosting de nivel 2: migraciones de sitios, actualizaciones de PHP, Rancher y AWS.',
    },
  },
  {
    company: 'Dividing Zero',
    role: { en: 'Freelance (part-time)', es: 'Freelance (medio tiempo)' },
    dates: 'Oct 2023 – Jan 2026',
    location: { en: 'New Zealand', es: 'Nueva Zelanda' },
    description: {
      en: 'Custom WordPress development (Sage, Gutenberg, React).',
      es: 'Desarrollo WordPress a medida (Sage, Gutenberg, React).',
    },
  },
  {
    company: 'Dominio Estudio',
    role: null, // TODO: confirm job title
    dates: 'May 2024 – Nov 2025',
    location: { en: 'Bogotá', es: 'Bogotá' },
    description: {
      en: 'Laravel, Drupal, Vue.js and Node.js platforms.',
      es: 'Plataformas en Laravel, Drupal, Vue.js y Node.js.',
    },
  },
  {
    company: 'Tecactiva',
    role: null, // TODO: confirm job title
    dates: 'Mar 2022 – Oct 2023',
    location: { en: 'Bogotá', es: 'Bogotá' },
    description: {
      en: 'Web, e-commerce and mobile apps (Laravel, Next.js, React Native, Flutter, Firebase, Twilio).',
      es: 'Aplicaciones web, e-commerce y móviles (Laravel, Next.js, React Native, Flutter, Firebase, Twilio).',
    },
  },
  {
    company: 'Pera Dk',
    role: null, // TODO: confirm job title
    dates: 'Dec 2021 – Jan 2022',
    location: null,
    description: null, // TODO: add description
  },
  {
    company: 'Universidad de Pamplona',
    role: { en: 'Intern', es: 'Practicante' },
    dates: 'Jun – Dec 2021',
    location: null,
    description: null, // TODO: add description
  },
];
