import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// GitHub Pages *project site*: served from a sub-path. `site` is the domain and
// `base` is the repo sub-path, so canonical URLs, hreflang, sitemap, assets and
// internal links all resolve under /portfolio/. If you move to a user site
// (repo named `ivanveraj.github.io`) or a custom domain, set base back to '/'.
export default defineConfig({
  site: 'https://ivanveraj.github.io',
  base: '/portfolio',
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
