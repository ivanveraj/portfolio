import type { ExperienceItem } from '../lib/types';

/**
 * Timeline-only roles (no dedicated case-study pages). Ordered most-recent first.
 * The Convesio roles below are part of one tenure (Feb 2024 – Nov 2026, remote US,
 * five roles across four products). `null` fields render a visible TODO marker.
 */
export const experience: ExperienceItem[] = [
  {
    company: 'Convesio',
    role: {
      en: 'Engineering Developer · ConvesioConvert',
      es: 'Desarrollador de Software · ConvesioConvert',
    },
    dates: 'Jan 2025 – Oct 2025',
    location: { en: 'Remote, US', es: 'Remoto, EE. UU.' },
    description: {
      en: 'Shipped features end-to-end on a React.js frontend and Node.js backend for a marketing automation app: abandoned-cart recovery, bulk campaigns and automated communications, with Zapier integration and Sentry monitoring across clustered production environments.',
      es: 'Entregué funcionalidades end-to-end en un frontend React.js y backend Node.js para una app de automatización de marketing: recuperación de carritos abandonados, campañas masivas y comunicaciones automatizadas, con integración de Zapier y monitoreo con Sentry en entornos de producción en clúster.',
    },
  },
  {
    company: 'Convesio',
    role: {
      en: 'Engineering Developer · AgencyOps',
      es: 'Desarrollador de Software · AgencyOps',
    },
    dates: 'Apr 2024 – Jan 2025',
    location: { en: 'Remote, US', es: 'Remoto, EE. UU.' },
    description: {
      en: 'Contributed to the migration from a React.js app to Laravel + Filament, including legacy-to-new database migrations with full data integrity, and implemented Single Sign-On across three applications with Auth0 and secure authentication flows.',
      es: 'Participé en la migración de una app React.js a Laravel + Filament, incluyendo migraciones de base de datos de legado a nuevo con integridad total de datos, e implementé Single Sign-On en tres aplicaciones con Auth0 y flujos de autenticación seguros.',
    },
  },
  {
    company: 'Convesio',
    role: { en: 'Customer Support Engineer II', es: 'Ingeniero de Soporte al Cliente II' },
    dates: 'Feb 2024 – Apr 2024',
    location: { en: 'Remote, US', es: 'Remoto, EE. UU.' },
    description: {
      en: 'Worked directly with hosting customers to resolve complex WordPress, networking and performance issues in production; handled site migrations and PHP upgrades, added application flavors (e.g. Laravel) in Rancher, and troubleshot AWS load balancing and Linux environments.',
      es: 'Trabajé directamente con clientes de hosting para resolver problemas complejos de WordPress, redes y rendimiento en producción; realicé migraciones de sitios y actualizaciones de PHP, agregué flavors de aplicaciones (p. ej. Laravel) en Rancher, y diagnostiqué balanceo de carga en AWS y entornos Linux.',
    },
  },
  {
    company: 'Dividing Zero',
    role: {
      en: 'Full-Stack Developer · Freelance (part-time)',
      es: 'Desarrollador Full-Stack · Freelance (medio tiempo)',
    },
    dates: 'Oct 2023 – Jan 2026',
    location: { en: 'Remote, New Zealand', es: 'Remoto, Nueva Zelanda' },
    description: {
      en: 'Built custom WordPress solutions with Sage, Gutenberg blocks and reusable React components; modernized legacy sites through refactoring, dependency upgrades, performance and security improvements.',
      es: 'Construí soluciones WordPress a medida con Sage, bloques de Gutenberg y componentes React reutilizables; modernicé sitios heredados mediante refactorización, actualización de dependencias y mejoras de rendimiento y seguridad.',
    },
  },
  {
    company: 'Dominio Estudio',
    role: { en: 'Full-Stack Developer', es: 'Desarrollador Full-Stack' },
    dates: 'May 2024 – Nov 2025',
    location: { en: 'Bogotá, Colombia', es: 'Bogotá, Colombia' },
    description: {
      en: 'Developed full-stack platforms with Laravel, Drupal, Vue.js, Node.js and PHP, from requirements and data modeling to production, with secure development practices and automated deployments.',
      es: 'Desarrollé plataformas full-stack con Laravel, Drupal, Vue.js, Node.js y PHP, desde requisitos y modelado de datos hasta producción, con prácticas de desarrollo seguro y despliegues automatizados.',
    },
  },
  {
    company: 'Tecactiva',
    role: { en: 'Full-Stack Engineer', es: 'Ingeniero Full-Stack' },
    dates: 'Mar 2022 – Oct 2023',
    location: { en: 'Bogotá, Colombia', es: 'Bogotá, Colombia' },
    description: {
      en: 'Built web apps, online stores and information systems with Laravel, WooCommerce, React.js, Next.js and Drupal, plus React Native and Flutter mobile apps with AWS, Firebase, Twilio and MongoDB.',
      es: 'Construí aplicaciones web, tiendas online y sistemas de información con Laravel, WooCommerce, React.js, Next.js y Drupal, además de apps móviles con React Native y Flutter usando AWS, Firebase, Twilio y MongoDB.',
    },
  },
  {
    company: 'Pera Dk',
    role: { en: 'Full-Stack Developer', es: 'Desarrollador Full-Stack' },
    dates: 'Dec 2021 – Jan 2022',
    location: { en: 'Pamplona, Colombia', es: 'Pamplona, Colombia' },
    description: null, // TODO: add a one-line description (not in CV)
  },
  {
    company: 'Universidad de Pamplona',
    role: { en: 'Back-End Developer Intern', es: 'Practicante de Desarrollo Back-End' },
    dates: 'Jun 2021 – Dec 2021',
    location: { en: 'Pamplona, Colombia', es: 'Pamplona, Colombia' },
    description: null, // TODO: add a one-line description (not in CV)
  },
];
