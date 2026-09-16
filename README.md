# ArborSolutions website

Astro + Tailwind CSS v4, static output, built for Cloudflare Pages.

## Editing content

Almost everything on the site — phone number, service descriptions, service
areas, process steps — lives in one file:

```
src/data/site.ts
```

Edit that file and every page that references it updates automatically.

## Structure

```
src/
  components/       Reusable UI (Header, Footer, CTAButton, ServiceCard, icons/)
  data/site.ts       Business facts: phone, services, service areas, process
  layouts/BaseLayout.astro   Shared <head>, header, footer, sticky call bar
  pages/
    index.astro              Home
    about.astro               About / Daniel Arrellanes
    service-areas.astro       Cities served
    contact.astro             Call / text contact page
    services/[slug].astro     One template, five pages generated from site.ts
    404.astro
  scripts/reveal.js  Scroll-reveal, mobile menu, header shadow (vanilla JS)
  styles/global.css  Design tokens (colors, fonts) via Tailwind v4 @theme
```

## Commands

| Command           | Action                                      |
| ------------------ | -------------------------------------------- |
| `npm install`       | Install dependencies                         |
| `npm run dev`       | Start local dev server at `localhost:4321`   |
| `npm run build`     | Build production site to `./dist/`           |
| `npm run preview`   | Preview the production build locally         |

## Deploying to Cloudflare Pages

1. Push this repo to GitHub/GitLab.
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**.
3. Build settings:
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Deploy. No environment variables or backend needed — the site is fully static.

`public/_headers` sets basic security headers and asset caching; Cloudflare
Pages picks it up automatically.
