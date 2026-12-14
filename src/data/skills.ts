import type { SkillGroup } from '../lib/types';

/**
 * Grouped skills, aligned with the CV. The AI-augmented workflow is listed first
 * on purpose — it's a core part of how I deliver. Keep these grounded in real
 * experience; don't pad with tools not actually used.
 */
export const skillGroups: SkillGroup[] = [
  {
    title: { en: 'AI-augmented workflow', es: 'Flujo potenciado por IA' },
    skills: ['Claude', 'Cursor', 'ChatGPT', 'Gemini', 'Agent orchestration', 'AI code review'],
  },
  {
    title: { en: 'Laravel ecosystem', es: 'Ecosistema Laravel' },
    skills: [
      'Laravel',
      'Livewire',
      'Alpine.js',
      'Tailwind CSS (TALL)',
      'Filament',
      'Queues & Horizon',
      'Laravel Cashier',
      'Eloquent',
    ],
  },
  {
    title: { en: 'Frontend, JS & mobile', es: 'Frontend, JS y móvil' },
    skills: ['React.js', 'Next.js', 'Node.js', 'Vue.js', 'JavaScript', 'React Native', 'Flutter', 'REST APIs', 'Twilio'],
  },
  {
    title: { en: 'Payments', es: 'Pagos' },
    skills: ['ConvesioPay', 'Stripe', 'Laravel Cashier', 'PayPal', 'NMI', 'Authorize.net', 'Payment webhooks'],
  },
  {
    title: { en: 'WordPress', es: 'WordPress' },
    skills: ['WordPress', 'WooCommerce', 'Plugin development', 'Hook/action conflicts', 'Gutenberg blocks', 'Sage'],
  },
  {
    title: { en: 'Databases & performance', es: 'Bases de datos y rendimiento' },
    skills: [
      'MySQL',
      'MariaDB',
      'PostgreSQL',
      'MongoDB',
      'Firebase',
      'Keyset / cursor pagination',
      'Bulk upserts',
      'LazyCollection streaming',
    ],
  },
  {
    title: { en: 'Auth & security', es: 'Autenticación y seguridad' },
    skills: ['Clerk', 'Auth0', 'Single Sign-On (SSO)', 'Secure auth flows', 'Security-audit remediation'],
  },
  {
    title: { en: 'Testing & QA', es: 'Pruebas y QA' },
    skills: ['Unit / feature / integration tests', 'QA before releases', 'CI test pipelines', 'Sandbox payment QA'],
  },
  {
    title: { en: 'DevOps & cloud', es: 'DevOps y nube' },
    skills: ['CI/CD (GitHub Actions)', 'AWS', 'Rancher', 'Linux', 'Multi-cluster hosting', 'Load balancing', 'Sentry'],
  },
];
