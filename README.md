# Ivan Vera — Portfolio

Fast, bilingual (English default, Spanish secondary) developer portfolio built with
**Astro + TypeScript + Tailwind CSS**, with small React islands for the interactive bits.
100% static output — deployable to any free static host.

- **English:** `/`
- **Spanish:** `/es`

---

## Tech stack

| Concern | Choice |
| --- | --- |
| Framework | Astro 5 (static output) + TypeScript (strict) |
| Styling | Tailwind CSS 3 with CSS-variable design tokens (dark default + light) |
| Interactivity | React 19 islands (`client:idle` / `client:visible`) only where needed |
| i18n | Custom, dependency-free (`src/i18n/`), routes `/` and `/es`, hreflang tags |
| SEO | Per-page meta, canonical, Open Graph/Twitter, `@astrojs/sitemap`, `robots.txt` |
| Contact form | Formspree (env var), with a graceful no-JS / unconfigured fallback |
| Fonts | Inter Variable, self-hosted via `@fontsource-variable/inter` |

No heavy UI libraries. The only client JS are five tiny islands: theme toggle,
language toggle, mobile menu, project filters and the contact form.

---

## Local setup

Requirements: **Node 20+** (tested on Node 22/24) and npm.

```bash
npm install
npm run dev        # http://localhost:4321  (and /es)
```

Other scripts:

```bash
npm run build      # type-check (astro check) + static build to dist/
npm run preview    # preview the production build locally
```

> **Sandbox note:** inside restricted/CI sandboxes that block writes to the home
> directory, prefix commands with `ASTRO_TELEMETRY_DISABLED=1` (Astro otherwise
> tries to write a telemetry file under `~/Library`). Not needed on a normal machine.

---

## Editing content (no components to touch)

All text lives in typed data files under `src/data/` with `{ en, es }` fields:

| File | What it holds |
| --- | --- |
| `src/data/profile.ts` | Name, headline, value prop, location, email, socials, CV links, summary, hero badges, photo |
| `src/data/projects.ts` | Featured projects + full case-study content |
| `src/data/experience.ts` | Experience timeline |
| `src/data/education.ts` | Education, certifications, languages |
| `src/data/skills.ts` | Skill groups |
| `src/i18n/ui.ts` | UI micro-copy (nav, buttons, labels) in EN/ES |

Any field set to `null` (or an empty string/array) renders a **visible amber TODO
marker** on the site, so nothing silently ships blank. See the TODO list below.

### Re-theming

Edit the CSS variables in `src/styles/global.css` (`:root` = light, `.dark` = dark).
The accent is teal by default — change `--accent` / `--accent-strong` in both blocks.

---

## Assets you need to add

- **CV PDFs** → `public/cv/Ivan_Vera_CV_EN.pdf` is in place (English). Add a
  Spanish `public/cv/Ivan_Vera_CV_ES.pdf` and update `profile.cv.es`; until then
  the Spanish "Download CV" button serves the English PDF.
- **Project images** → replace the SVG placeholders in `public/projects/<slug>/`
  (`hero.svg` + `screenshot-*.svg`). You can swap to `.png`/`.jpg`; just update the
  paths in `src/data/projects.ts`.
- **Profile photo** → `public/ivan-vera.svg` (replace with a real photo; update
  `profile.photo`).
- **Open Graph image** → `public/og/og-default.svg`. For best social previews,
  replace with a **1200×630 PNG** and point `ogImage` / the default in
  `src/components/Seo.astro` to it (some scrapers don't render SVG).
- **Favicon** → `public/favicon.svg` (simple "IV" mark; replace if you like).

---

## Contact

The contact section uses **direct links** — email, WhatsApp and phone — plus
LinkedIn and GitHub. There's no form backend to configure (and no env vars). Edit
these in `src/data/profile.ts` (`email`, `phone`, `whatsapp`, `socials`).

---

## Deploy (free hosting)

Output is fully static (`dist/`), so any of these free tiers work. No environment
variables are required.

### Cloudflare Pages
- Framework preset: **Astro** · Build: `npm run build` · Output: `dist`

### Vercel
- Import the repo; Vercel auto-detects Astro. Build: `npm run build` · Output: `dist`

### Netlify
- Build: `npm run build` · Publish directory: `dist`

### GitHub Pages (current deploy)
- **Live:** https://ivanveraj.github.io/portfolio/
- This is a **project site**, so `astro.config.mjs` sets `site: 'https://ivanveraj.github.io'`
  and `base: '/portfolio'`. Pages source is **GitHub Actions** (`.github/workflows/deploy.yml`),
  so every push to `main` rebuilds and deploys automatically.
- If you later rename the repo to `ivanveraj.github.io` (user site) or add a custom
  domain, set `base` back to `'/'` and update the `robots.txt` sitemap URL.
- Note: on a project site `robots.txt` lives under `/portfolio/` and is not read by
  crawlers at the domain root — submit the sitemap URL manually in Search Console.

---

## Accessibility & performance

- Semantic HTML, skip-link, keyboard-navigable, visible focus rings, `aria` labels.
- Respects `prefers-reduced-motion`; animations are subtle fade/translate only.
- Dark/light meet WCAG AA contrast for text and the accent.
- Images are lazy-loaded with explicit dimensions; JS is deferred (`idle`/`visible`).
- Targets Lighthouse 95+ across categories. Run an audit after you add real images
  and CV files (placeholder SVGs are lightweight but swap in optimized assets).

---

## Outstanding TODOs (content to provide)

These are the fields currently rendering a TODO marker on the site:

**Profile**
- [ ] Confirm GitHub profile URL (`src/data/profile.ts` — currently `github.com/ivanveraj`).

**Projects (`src/data/projects.ts`)**
- [ ] **Convesio Console** — Results (metrics/outcomes).
- [ ] **PeachPay for WooCommerce** — Results (metrics/outcomes).
- [ ] **Haiderr** — Dates; stack; project URL; key decision (tenancy strategy); results.
- [ ] **Road2College** — Company; role; dates; the problem; what I built; key decision; results.
- [ ] **Auckland Weddings** — Company; role; dates; stack; the problem; what I built; key decision; results.

**Experience (`src/data/experience.ts`)**
- [ ] One-line descriptions for Pera Dk and the Universidad de Pamplona internship (not in the CV).

**Assets**
- [ ] Add a Spanish CV `public/cv/Ivan_Vera_CV_ES.pdf` and update `profile.cv.es` (English CV already in place).
- [ ] Replace placeholder images in `public/projects/<slug>/`, `public/og/og-default.svg`, `public/ivan-vera.svg` (real screenshots + a real photo; a 1200×630 PNG for OG).

---

## Project structure

```
src/
├─ data/          # typed EN/ES content (edit here)
├─ i18n/          # ui strings + helpers (getLangFromUrl, useTranslations, …)
├─ lib/types.ts   # content types (Localized<T>, Project, …)
├─ layouts/       # BaseLayout
├─ components/
│  ├─ ui/         # Section, Container, Button, Badge, Todo, SocialIcon
│  ├─ islands/    # React: ThemeToggle, LangToggle, MobileMenu
│  ├─ sections/   # Hero, FeaturedProjects, About, Skills, Experience, Education, Contact, CaseStudy, HomeSections
│  ├─ Header.astro · Footer.astro · Seo.astro
└─ pages/
   ├─ index.astro · 404.astro
   ├─ es/index.astro
   ├─ projects/[slug].astro
   └─ es/projects/[slug].astro
```
