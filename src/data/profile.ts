import type { Profile } from '../lib/types';

export const profile: Profile = {
  name: 'Ivan Vera',
  headline: {
    en: 'Senior Laravel & Full-Stack Engineer | Payments · SaaS · E-commerce',
    es: 'Desarrollador Laravel y Full-Stack Senior | Pagos · SaaS · E-commerce',
  },
  valueProp: {
    en: 'I build payment integrations, SaaS platforms and e-commerce systems in Laravel for US and international teams — working in an AI-augmented workflow to ship faster without lowering the bar on architecture, security or quality.',
    es: 'Construyo integraciones de pago, plataformas SaaS y sistemas de e-commerce en Laravel para equipos de EE. UU. e internacionales — con un flujo potenciado por IA para entregar más rápido sin bajar el listón en arquitectura, seguridad o calidad.',
  },
  location: {
    en: 'Colombia (UTC-5) · Remote · Works daily with US teams',
    es: 'Colombia (UTC-5) · Remoto · Trabajo a diario con equipos de EE. UU.',
  },
  email: 'jivanveraj@gmail.com',
  phone: '+57 315 444 2476',
  whatsapp: '573154442476',
  socials: [
    { label: 'Email', url: 'mailto:jivanveraj@gmail.com', icon: 'email' },
    { label: 'WhatsApp', url: 'https://wa.me/573154442476', icon: 'whatsapp' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/ivanveraj', icon: 'linkedin' },
    // TODO: confirm GitHub profile URL (placeholder uses the username seen locally).
    { label: 'GitHub', url: 'https://github.com/ivanveraj', icon: 'github' },
    { label: '+57 315 444 2476', url: 'tel:+573154442476', icon: 'phone' },
  ],
  cv: {
    en: '/cv/Ivan_Vera_CV_EN.pdf',
    // TODO: add a Spanish CV; currently points to the English PDF as a fallback.
    es: '/cv/Ivan_Vera_CV_EN.pdf',
  },
  summary: {
    en: "Senior Full-Stack Engineer with 5+ years shipping SaaS and e-commerce products for US and international companies, specialized in Laravel and payment systems. I've built payment integrations and webhooks for ConvesioPay, Stripe/Laravel Cashier, PayPal, NMI and Authorize.net in a multi-gateway WooCommerce checkout plugin, Single Sign-On with Clerk across a four-product SaaS platform, and queue-driven Laravel back-ends (Horizon, keyset pagination, bulk operations) processing millions of records. Over the last 18 months I've also delivered end-to-end features with React.js and Node.js. I'm also the founder and lead developer of Haiderr, a multi-tenant SaaS for beauty businesses.",
    es: 'Ingeniero Full-Stack Senior con más de 5 años desarrollando productos SaaS y de e-commerce para empresas de EE. UU. e internacionales, especializado en Laravel y sistemas de pago. He construido integraciones de pago y webhooks para ConvesioPay, Stripe/Laravel Cashier, PayPal, NMI y Authorize.net en un plugin de checkout multi-pasarela para WooCommerce, Single Sign-On con Clerk en una plataforma SaaS de cuatro productos, y back-ends en Laravel basados en colas (Horizon, paginación keyset, operaciones masivas) que procesan millones de registros. En los últimos 18 meses también he entregado funcionalidades end-to-end con React.js y Node.js. Además soy fundador y desarrollador principal de Haiderr, un SaaS multi-tenant para negocios de belleza.',
  },
  aiHighlight: {
    en: 'I lead an AI-augmented development workflow: I define the task, context and constraints for agents like Claude, Cursor, ChatGPT and Gemini, then review, test and refine their output — owning architecture, clean-code standards and final quality, and catching hallucinations instead of shipping them.',
    es: 'Lidero un flujo de desarrollo potenciado por IA: defino la tarea, el contexto y las restricciones para agentes como Claude, Cursor, ChatGPT y Gemini, y luego reviso, pruebo y refino su salida — siendo responsable de la arquitectura, los estándares de código limpio y la calidad final, y detectando alucinaciones en vez de publicarlas.',
  },
  badges: ['Laravel', 'React', 'Node.js', 'Stripe', 'AWS'],
  photo: '/ivan-vera.svg',
  photoAlt: {
    en: 'Portrait of Ivan Vera',
    es: 'Retrato de Ivan Vera',
  },
};
