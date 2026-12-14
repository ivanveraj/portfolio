import type { Profile } from '../lib/types';

export const profile: Profile = {
  name: 'Ivan Vera',
  headline: {
    en: 'Senior Laravel & Full-Stack Engineer | Payments · SaaS · E-commerce',
    es: 'Desarrollador Laravel y Full-Stack Senior | Pagos · SaaS · E-commerce',
  },
  valueProp: {
    en: 'I build payment integrations, SaaS platforms and e-commerce systems in Laravel for US and international teams — from Stripe and WooCommerce checkouts to queue-driven back-ends processing millions of records.',
    es: 'Construyo integraciones de pago, plataformas SaaS y sistemas de e-commerce en Laravel para equipos de EE. UU. e internacionales — desde checkouts con Stripe y WooCommerce hasta back-ends con colas que procesan millones de registros.',
  },
  location: {
    en: 'Colombia (UTC-5) · Remote · Works daily with US teams',
    es: 'Colombia (UTC-5) · Remoto · Trabajo a diario con equipos de EE. UU.',
  },
  email: 'jsjlds66@gmail.com',
  socials: [
    { label: 'Email', url: 'mailto:jsjlds66@gmail.com', icon: 'email' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/ivanveraj', icon: 'linkedin' },
    // TODO: confirm GitHub profile URL (placeholder uses the username seen locally).
    { label: 'GitHub', url: 'https://github.com/ivanveraj', icon: 'github' },
  ],
  cv: {
    en: '/cv/Ivan_Vera_CV_EN.pdf',
    es: '/cv/Ivan_Vera_CV_ES.pdf',
  },
  summary: {
    en: "Senior Full-Stack Engineer with 5+ years shipping SaaS and e-commerce products for US and international companies, specialized in Laravel and payment systems. I've built payment integrations and webhooks for ConvesioPay, Stripe/Laravel Cashier, PayPal, NMI and Authorize.net, Single Sign-On across a four-product SaaS platform, and queue-driven Laravel back-ends processing millions of records. I work in an AI-augmented workflow, directing tools like Claude and Cursor while owning architecture, code review and quality.",
    es: 'Ingeniero Full-Stack Senior con más de 5 años desarrollando productos SaaS y de e-commerce para empresas de EE. UU. e internacionales, especializado en Laravel y sistemas de pago. He construido integraciones de pago y webhooks para ConvesioPay, Stripe/Laravel Cashier, PayPal, NMI y Authorize.net, Single Sign-On en una plataforma SaaS de cuatro productos, y back-ends en Laravel basados en colas que procesan millones de registros. Trabajo con un flujo potenciado por IA, dirigiendo herramientas como Claude y Cursor mientras soy responsable de la arquitectura, la revisión de código y la calidad.',
  },
  badges: ['Laravel', 'React', 'Node.js', 'Stripe', 'AWS'],
  photo: '/ivan-vera.svg',
  photoAlt: {
    en: 'Portrait of Ivan Vera',
    es: 'Retrato de Ivan Vera',
  },
};
