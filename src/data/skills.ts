import type { SkillGroup } from '../lib/types';

/**
 * Grouped skills. Keep these grounded in real experience from the projects and
 * timeline — do not pad with tools you haven't used.
 */
export const skillGroups: SkillGroup[] = [
  {
    title: { en: 'Laravel ecosystem', es: 'Ecosistema Laravel' },
    skills: ['Laravel', 'Livewire', 'Filament', 'Blade', 'Eloquent', 'Laravel Cashier', 'Queues / Horizon'],
  },
  {
    title: { en: 'Frontend & JS', es: 'Frontend y JS' },
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Alpine.js', 'Vue.js', 'Tailwind CSS'],
  },
  {
    title: { en: 'Payments', es: 'Pagos' },
    skills: ['Stripe', 'Laravel Cashier', 'PayPal', 'NMI', 'Authorize.net', 'ConvesioPay', 'Webhooks'],
  },
  {
    title: { en: 'Databases & performance', es: 'Bases de datos y rendimiento' },
    skills: [
      'MySQL',
      'PostgreSQL',
      'Keyset / cursor pagination',
      'LazyCollection streaming',
      'Query optimization',
      'Redis',
    ],
  },
  {
    title: { en: 'Auth & security', es: 'Autenticación y seguridad' },
    skills: ['Auth0', 'Single Sign-On (SSO)', 'OAuth', 'Security-audit remediation'],
  },
  {
    title: { en: 'DevOps & cloud', es: 'DevOps y nube' },
    skills: ['AWS', 'Docker', 'GitHub Actions (CI/CD)', 'Rancher', 'Horizon', 'Vercel'],
  },
  {
    title: { en: 'Testing & QA', es: 'Pruebas y QA' },
    skills: ['PHPUnit', 'Pest', 'Automated testing', 'Sandbox payment QA'],
  },
  {
    title: { en: 'AI tools', es: 'Herramientas de IA' },
    skills: ['Claude', 'Cursor', 'AI-augmented workflow'],
  },
];
