# Ashutosh Kumar — Portfolio

Portfolio website for Ashutosh Kumar, Creative Director (New Delhi).

**Stack:** Next.js 16 (App Router, hosted on Vercel) · React 19 · JavaScript · Tailwind CSS v4 · Vitest + Testing Library

## Getting started

```bash
nvm use          # Node 22 (see .nvmrc)
npm install
npm run dev      # http://localhost:3000
```

| Script                 | What it does                                |
| ---------------------- | ------------------------------------------- |
| `npm run dev`          | Dev server with hot reload                  |
| `npm run build`        | Production build                            |
| `npm run start`        | Serve the production build locally          |
| `npm test`             | Unit, component and content-integrity tests |
| `npm run lint`         | ESLint (Next.js core-web-vitals rules)      |
| `npm run format`       | Format everything with Prettier             |
| `npm run format:check` | Check formatting (runs in CI)               |

## Editing content

You never need to touch components to change content.

| To change                                   | Edit                                    |
| ------------------------------------------- | --------------------------------------- |
| Email, socials, résumé, intro, clients, bio | `src/content/site.js`                   |
| Projects: text, details, images, order      | `src/content/projects.js`               |
| Colours, fonts, easing                      | `@theme` block in `src/app/globals.css` |
| Portrait                                    | `src/assets/site/portrait.jpg`          |

### Media formats

- **Images:** WebP, max 2400px on the long edge, quality ~80.
  `cwebp -q 80 -resize 2400 0 in.jpg -o out.webp` (or any exporter).
- **Video:** WebM (VP9) with an MP4 (H.264) fallback, 720px wide, muted, 10–15s loops.
  `ffmpeg -i in.mp4 -t 12 -an -vf scale=720:-2 -c:v libvpx-vp9 -crf 48 -b:v 0 out.webm`
  `ffmpeg -i in.mp4 -t 12 -an -vf scale=720:-2 -c:v libx264 -crf 28 -movflags +faststart out.mp4`

### Add a project

1. Put images in `src/assets/projects/<slug>/`.
2. Import them at the top of `src/content/projects.js`.
3. Add an entry to the `projects` array (set its `category` for the works filter). Array order = display order; the `slug` becomes the URL `/work/<slug>/`.

Each project's fields are documented with a JSDoc `Project` type at the top of the file, so editors autocomplete them. Gallery items take `layout: 'full' | 'half' | 'inset'`, an optional `caption`, and `isVideo: true` for a play badge. `draft: true` shows a "Content in progress" note.

## Pages

| Route           | What it is                                                    |
| --------------- | ------------------------------------------------------------- |
| `/`             | One-line statement + endless strip of work (pauses on hover)  |
| `/works/`       | All projects, filterable by category                          |
| `/work/<slug>/` | Case study: details, overview, gallery (images + video loops) |
| `/about/`       | Portrait, bio, selected work, capabilities, clients           |
| `/contact/`     | Email, socials, location + local time, services               |

Design: dark by default (#111 / #ECEBE8, accent #9E9EFF), Work Sans in small caps, with a light-mode toggle remembered per browser. Layout inspired by the Künstler Framer template.

## Project structure

```
src/
├── app/                    routes (App Router): page, works, work/[slug], about, contact, not-found
│   ├── layout.js           html shell, theme script, header/footer, analytics
│   ├── opengraph-image.js  share card
│   └── globals.css         Tailwind, theme tokens (dark + light), motion
├── components/             Header, Footer, ThemeToggle, WorkStrip, WorksList, Gallery, VideoLoop…
├── hooks/                  useReveal, useLocalTime
├── content/                site.js + projects.js — all editable content
├── lib/                    helpers (categories, strip items, next project)
└── assets/                 images as .webp
public/media/<slug>/        video loops: <name>.webm, <name>.mp4 fallback, <name>.webp poster
```

## Motion

- `data-reveal` fades content in on scroll; stagger with an inline `--delay`.
- The home strip is a CSS marquee (`.marquee-track` in `globals.css`); speed scales with the number of images.
- Everything stops under `prefers-reduced-motion`.

## Deployment

Hosted on **Vercel**: every push to `main` deploys; pull requests get preview URLs.

- Images are served through Vercel Image Optimization (AVIF/WebP, sized per screen).
- Video loops in `public/media` are cached for a year (see `headers()` in `next.config.mjs`).
- **Analytics + Speed Insights** are wired in (`@vercel/analytics`, `@vercel/speed-insights`). Turn them on once in the Vercel dashboard → Analytics / Speed Insights.

| Variable               | Purpose                                                                                         |
| ---------------------- | ----------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Custom domain, used for canonical/OG URLs and sitemap. Falls back to the Vercel production URL. |

## Quality checks

CI (`.github/workflows/ci.yml`) runs lint, format check, tests and a build on every push and PR.

- `tests/content.test.js` fails the build if a project is missing a field, an alt text, or a video file.
- Baseline Lighthouse (mobile, local): Performance 90 · Accessibility 100 · Best practices 96 · SEO 100.

## Before launch

- [ ] Real email, LinkedIn, Instagram, résumé link in `src/content/site.js`
- [ ] Real bio
- [ ] Write-ups for every project with `draft: true`
- [ ] Replace placeholder images with final media
- [ ] Set `NEXT_PUBLIC_SITE_URL`
