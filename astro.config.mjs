import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// `site` drives canonical URLs, hreflang, sitemap and Open Graph. This is a
// GitHub Pages *user site* (served at the domain root), so no `base` is needed.
// If you later move to a custom domain, update this value.
export default defineConfig({
  site: 'https://ivanveraj.github.io',
  output: 'static',
  integrations: [
    react(),
    tailwind({ applyBaseStyles: false }),
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', es: 'es' },
      },
    }),
  ],
});
