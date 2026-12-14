import type { Project } from '../lib/types';

/**
 * Featured projects, rendered as case-study cards that link to /projects/[slug].
 * Fields set to `null` (or an empty string/array) render a visible TODO marker
 * on the site and are listed in the README. Do NOT invent metrics or results.
 */
export const projects: Project[] = [
  {
    slug: 'convesio-console',
    featured: true,
    order: 1,
    title: { en: 'Convesio Console', es: 'Convesio Console' },
    company: { en: 'Convesio', es: 'Convesio' },
    role: { en: 'Senior Software Developer · Console', es: 'Desarrollador de Software Senior · Console' },
    dates: 'Jun 2026 – Nov 2026',
    summary: {
      en: 'Control panel to create and manage WordPress sites hosted across multiple server clusters, including Express Sites.',
      es: 'Panel de control para crear y gestionar sitios WordPress alojados en múltiples clústeres de servidores, incluyendo Express Sites.',
    },
    stack: [
      'Laravel',
      'Livewire',
      'Alpine.js',
      'Tailwind CSS',
      'Filament',
      'Queues/Horizon',
      'Stripe',
      'Laravel Cashier',
    ],
    links: [{ label: 'Live', url: 'https://convesio.com/features/console/' }],
    heroImage: '/projects/convesio-console/hero.svg',
    problem: {
      en: 'Convesio hosts WordPress sites across multiple server clusters. The console has to create, configure and monitor those sites — including Express Sites with analytics, backups, logs and malware scanning — while some underlying tables hold millions of rows, where naive OFFSET queries exhaust memory and time out.',
      es: 'Convesio aloja sitios WordPress en múltiples clústeres de servidores. La consola debe crear, configurar y monitorear esos sitios — incluyendo Express Sites con analíticas, backups, logs y escaneo de malware — mientras algunas tablas subyacentes contienen millones de filas, donde las consultas OFFSET ingenuas agotan la memoria y provocan timeouts.',
    },
    whatIBuilt: {
      en: 'I shipped features across the console and its Express Sites area: site management, Cloudflare analytics, one-click WP-Admin, config editor, backups, access logs, malware scanning and plan health. To keep multi-million-row tables fast I used keyset pagination (chunkById, lazyById, cursorPaginate), bulk upserts, LazyCollection streaming and toBase queries, and moved heavy work into background jobs on queues supervised by Horizon. I also implemented Stripe/Cashier billing and webhooks, and owned automated tests, QA and code reviews.',
      es: 'Desarrollé funcionalidades en toda la consola y su área de Express Sites: gestión de sitios, analíticas de Cloudflare, acceso a WP-Admin en un clic, editor de configuración, backups, logs de acceso, escaneo de malware y estado del plan. Para mantener rápidas las tablas de millones de filas usé paginación por keyset (chunkById, lazyById, cursorPaginate), upserts masivos, streaming con LazyCollection y consultas toBase, y moví el trabajo pesado a jobs en segundo plano sobre colas supervisadas por Horizon. También implementé la facturación y los webhooks con Stripe/Cashier, y me encargué de las pruebas automatizadas, el QA y las revisiones de código.',
    },
    keyDecision: {
      en: 'Replace OFFSET-based pagination with keyset/cursor pagination and streaming (LazyCollection, cursor queries) so memory stays flat and response times remain stable even on tables with millions of rows.',
      es: 'Reemplazar la paginación basada en OFFSET por paginación keyset/cursor y streaming (LazyCollection, consultas cursor) para que el uso de memoria se mantenga constante y los tiempos de respuesta estables incluso en tablas con millones de filas.',
    },
    results: null, // TODO: add measurable results (e.g. latency/memory improvements)
    gallery: [
      {
        src: '/projects/convesio-console/screenshot-1.svg',
        alt: { en: 'Convesio Console dashboard (placeholder)', es: 'Panel de Convesio Console (placeholder)' },
      },
      {
        src: '/projects/convesio-console/screenshot-2.svg',
        alt: { en: 'Express Sites management (placeholder)', es: 'Gestión de Express Sites (placeholder)' },
      },
    ],
  },
  {
    slug: 'peachpay-woocommerce',
    featured: true,
    order: 2,
    title: { en: 'PeachPay for WooCommerce', es: 'PeachPay para WooCommerce' },
    company: { en: 'Convesio', es: 'Convesio' },
    role: { en: 'Senior Software Developer · PeachPay', es: 'Desarrollador de Software Senior · PeachPay' },
    dates: 'Oct 2025 – Jun 2026',
    summary: {
      en: 'Multi-gateway WooCommerce checkout and payments plugin.',
      es: 'Plugin de checkout y pagos multi-pasarela para WooCommerce.',
    },
    stack: ['PHP', 'WordPress', 'WooCommerce', 'JavaScript', 'GitHub Actions'],
    links: [{ label: 'WordPress.org', url: 'https://wordpress.org/plugins/peachpay-for-woocommerce/' }],
    heroImage: '/projects/peachpay-woocommerce/hero.svg',
    problem: {
      en: 'A WooCommerce checkout plugin has to support many payment gateways, run on wildly different store setups, and never break a merchant’s ability to take money — even when other plugins hook into the same checkout actions and filters.',
      es: 'Un plugin de checkout para WooCommerce debe soportar muchas pasarelas de pago, funcionar en configuraciones de tienda muy distintas y nunca romper la capacidad del comercio de cobrar — incluso cuando otros plugins se enganchan a las mismas acciones y filtros del checkout.',
    },
    whatIBuilt: {
      en: 'I built and maintained integrations and webhooks for ConvesioPay, Stripe, PayPal, NMI and Authorize.net; set up CI/CD with GitHub Actions and automated tests; ran QA of payment flows in sandbox mode; shipped production releases; fixed customer-specific conflicts with other plugins’ hooks and actions; and remediated security-audit findings.',
      es: 'Construí y mantuve integraciones y webhooks para ConvesioPay, Stripe, PayPal, NMI y Authorize.net; configuré CI/CD con GitHub Actions y pruebas automatizadas; realicé QA de los flujos de pago en modo sandbox; publiqué versiones en producción; resolví conflictos específicos de clientes con hooks y actions de otros plugins; y corregí hallazgos de auditorías de seguridad.',
    },
    keyDecision: {
      en: 'Gate every change behind GitHub Actions automated tests and sandbox payment-flow QA before release, so updates to a multi-gateway checkout could ship across customer sites without breaking live payments.',
      es: 'Condicioné cada cambio a pruebas automatizadas con GitHub Actions y QA de los flujos de pago en sandbox antes de publicar, para que las actualizaciones de un checkout multi-pasarela llegaran a los sitios de clientes sin romper pagos en producción.',
    },
    results: null, // TODO: add measurable results
    gallery: [
      {
        src: '/projects/peachpay-woocommerce/screenshot-1.svg',
        alt: { en: 'PeachPay checkout (placeholder)', es: 'Checkout de PeachPay (placeholder)' },
      },
      {
        src: '/projects/peachpay-woocommerce/screenshot-2.svg',
        alt: { en: 'Payment gateways settings (placeholder)', es: 'Ajustes de pasarelas de pago (placeholder)' },
      },
    ],
  },
  {
    slug: 'haiderr',
    featured: true,
    order: 3,
    title: { en: 'Haiderr', es: 'Haiderr' },
    company: { en: 'Haiderr', es: 'Haiderr' },
    role: { en: 'Founder & Lead Developer', es: 'Fundador y Desarrollador Principal' },
    dates: '', // TODO: add dates
    summary: {
      en: 'Multi-tenant SaaS for beauty businesses: online bookings, POS, inventory, commissions and WhatsApp automation.',
      es: 'SaaS multi-tenant para negocios de belleza: reservas online, POS, inventario, comisiones y automatización por WhatsApp.',
    },
    stack: [], // TODO: add stack
    links: [], // TODO: add URL
    heroImage: '/projects/haiderr/hero.svg',
    problem: {
      en: 'Beauty businesses juggle bookings, in-person payments, stock and staff commissions across disconnected tools, and lose clients without an easy way to confirm and remind appointments.',
      es: 'Los negocios de belleza gestionan reservas, pagos presenciales, inventario y comisiones del personal con herramientas desconectadas, y pierden clientes al no tener una forma fácil de confirmar y recordar las citas.',
    },
    whatIBuilt: {
      en: 'A multi-tenant SaaS covering online bookings, a point-of-sale, inventory, staff commissions and WhatsApp automation for confirmations and reminders.',
      es: 'Un SaaS multi-tenant que cubre reservas online, un punto de venta (POS), inventario, comisiones del personal y automatización por WhatsApp para confirmaciones y recordatorios.',
    },
    keyDecision: null, // TODO: describe the tenancy strategy / key technical decision
    results: null, // TODO: add results
    gallery: [
      {
        src: '/projects/haiderr/screenshot-1.svg',
        alt: { en: 'Haiderr bookings (placeholder)', es: 'Reservas de Haiderr (placeholder)' },
      },
    ],
  },
  {
    slug: 'road2college',
    featured: true,
    order: 4,
    title: { en: 'Road2College', es: 'Road2College' },
    company: null, // TODO: add company
    role: null, // TODO: add role
    dates: '', // TODO: add dates
    summary: {
      en: 'US college-planning platform with memberships, tools and paid services, built on WordPress with a custom child theme.',
      es: 'Plataforma estadounidense de planificación universitaria con membresías, herramientas y servicios de pago, construida sobre WordPress con un tema hijo personalizado.',
    },
    stack: ['WordPress', 'PHP', 'Custom child theme'],
    links: [{ label: 'Live', url: 'https://www.road2college.com/' }],
    heroImage: '/projects/road2college/hero.svg',
    problem: null, // TODO
    whatIBuilt: null, // TODO: describe what you built
    keyDecision: null, // TODO
    results: null, // TODO
    gallery: [
      {
        src: '/projects/road2college/screenshot-1.svg',
        alt: { en: 'Road2College site (placeholder)', es: 'Sitio Road2College (placeholder)' },
      },
    ],
  },
  {
    slug: 'auckland-weddings',
    featured: true,
    order: 5,
    title: { en: 'Auckland Weddings', es: 'Auckland Weddings' },
    company: null, // TODO: add company
    role: null, // TODO: add role
    dates: '', // TODO: add dates
    summary: {
      en: 'Auckland wedding directory with vendor listings, categories, regional filtering, editorial content and advertising.',
      es: 'Directorio de bodas de Auckland con listados de proveedores, categorías, filtrado por región, contenido editorial y publicidad.',
    },
    stack: [], // TODO: add stack
    links: [{ label: 'Live', url: 'https://www.aucklandweddings.co.nz/' }],
    heroImage: '/projects/auckland-weddings/hero.svg',
    problem: null, // TODO
    whatIBuilt: null, // TODO: describe what you built
    keyDecision: null, // TODO
    results: null, // TODO
    gallery: [
      {
        src: '/projects/auckland-weddings/screenshot-1.svg',
        alt: { en: 'Auckland Weddings directory (placeholder)', es: 'Directorio Auckland Weddings (placeholder)' },
      },
    ],
  },
];

export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => a.order - b.order);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
