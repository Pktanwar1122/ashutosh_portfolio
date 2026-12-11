# Ashutosh Kumar — Portfolio

Portfolio website for Ashutosh Kumar, Creative Director (New Delhi).

Built with [Astro](https://astro.build), TypeScript and Tailwind CSS v4. Static output, no client framework, about 3 KB of JavaScript in total.

## Getting started

```bash
nvm use          # Node 22 (see .nvmrc)
npm install
npm run dev      # http://localhost:4321
```

| Script                 | What it does                                  |
| ---------------------- | --------------------------------------------- |
| `npm run dev`          | Local dev server with hot reload              |
| `npm run build`        | Type-check, then build static site to `dist/` |
| `npm run preview`      | Serve the production build locally            |
| `npm run format`       | Format everything with Prettier               |
| `npm run format:check` | Check formatting (runs in CI)                 |

## Editing content

You never need to touch components to change content.

| To change                                   | Edit                                      |
| ------------------------------------------- | ----------------------------------------- |
| Email, socials, résumé, intro, clients, bio | `src/config/site.ts`                      |
| A project's text, details, images, order    | `src/content/projects/<slug>.md`          |
| Colours and fonts                           | `@theme` block in `src/styles/global.css` |
| Portrait                                    | `src/assets/site/portrait.jpg`            |

### Add a project

1. Put images in `src/assets/projects/<slug>/`.
2. Create `src/content/projects/<slug>.md` — copy an existing file as a template.
3. Set `order` to control its position. The filename becomes the URL: `/work/<slug>/`.

Frontmatter is validated by the schema in `src/content.config.ts`. A missing or misspelt field fails the build with a clear error instead of shipping a broken page.

Gallery items take `layout: full | half | inset`, an optional `caption`, and `isVideo: true` to show a play badge. Set `draft: true` to show a "Content in progress" note on the case study.

### Images

Drop originals in `src/assets/`. Astro generates responsive WebP sizes at build time, so upload the highest-quality files you have (around 2560px on the long edge is plenty).

## Project structure

```
src/
├── assets/            images (optimised at build time)
├── components/        UI sections (Header, Hero, WorkGrid, ProjectIndex, Gallery…)
├── config/site.ts     site-wide content and settings
├── content/projects/  one markdown file per case study
├── content.config.ts  content schema (zod)
├── layouts/           BaseLayout (head, SEO, header, footer, scripts)
├── lib/               helpers (project sorting, base-path links)
├── pages/             routes: /, /about, /work/[slug], 404
├── scripts/           small client scripts (scroll reveal, local time, cursor preview)
└── styles/global.css  Tailwind import, design tokens, base styles
```

## Deployment

- **GitHub Pages:** `.github/workflows/deploy.yml` deploys on every push to `main`. Enable it once under Settings → Pages → Source: GitHub Actions.
- **Vercel / Netlify:** import the repo; build command `npm run build`, output `dist`. Set `SITE_URL` to the production domain.

Set `SITE_URL` (and `BASE_PATH` when hosting under a sub-path) so canonical URLs, Open Graph tags and the sitemap are correct.

## Before launch

- [ ] Real email, LinkedIn, Instagram and résumé link in `src/config/site.ts`
- [ ] Real bio
- [ ] Write-ups for every project marked `draft: true`
- [ ] Replace placeholder images with final media
- [ ] Set `SITE_URL` to the production domain

## Accessibility & performance

- Semantic landmarks, skip link, visible focus states, alt text required by the schema
- Motion respects `prefers-reduced-motion`; the cursor preview only runs on fine pointers
- Self-hosted fonts, responsive images, lazy loading below the fold
