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

| To change                                          | Edit                                    |
| -------------------------------------------------- | --------------------------------------- |
| Email, socials, résumé, clients, bio, footer note  | `src/content/site.js`                   |
| Page headlines (wrap a word in `*stars*` for lime) | `headlines` in `src/content/site.js`    |
| Projects: text, details, images, order, preview    | `src/content/projects.js`               |
| Colours, fonts, easing, header height              | `@theme` block in `src/app/globals.css` |
| Portrait                                           | `src/assets/site/portrait.webp`         |

### Media formats

- **Images:** WebP, max 2400px on the long edge, quality ~80.
  `cwebp -q 80 -resize 2400 0 in.jpg -o out.webp` (or any exporter).
- **Video:** WebM (VP9) with an MP4 (H.264) fallback, 720px wide, muted, 10–15s loops.
  `ffmpeg -i in.mp4 -t 12 -an -vf scale=720:-2 -c:v libvpx-vp9 -crf 48 -b:v 0 out.webm`
  `ffmpeg -i in.mp4 -t 12 -an -vf scale=720:-2 -c:v libx264 -crf 28 -movflags +faststart out.mp4`

### Add a project

1. Put images in `src/assets/projects/<slug>/`.
2. Import them at the top of `src/content/projects.js`.
3. Add an entry to the `projects` array. Array order = display order and sets the catalogue code (`N’001`, `N’002`…); the `slug` becomes the URL `/work/<slug>/`. Set `preview: { video: '/media/<slug>/<name>' }` to show a clip beside the cursor on the home index (otherwise the cover is used).

Each project's fields are documented with a JSDoc `Project` type at the top of the file, so editors autocomplete them. Gallery items take an `image` or a `video`, `layout: 'full' | 'half' | 'third' | 'inset'`, an optional `ratio` and `caption`. `draft: true` shows a "Write-up in progress" note.

Use the `tile(image, alt, layout, ratio)` and `clip(path, alt, caption)` helpers in `projects.js` for gallery items. `role`, `scope` and `year` are optional and hidden until set; `showHero: false` skips the wide hero for projects with only portrait media.

Clients in `site.clients` without a case study are listed on the home index as plain rows (`A’001`…).

## Pages

| Route           | What it is                                                                                   |
| --------------- | -------------------------------------------------------------------------------------------- |
| `/`             | Pinned headline + numbered project index with a cursor-following preview, then a stills grid |
| `/work/<slug>/` | Case study: coded title, overview, details, hero, gallery (images + video loops), next       |
| `/profile/`     | Headline, portrait, bio, selected work, capabilities, clients                                |
| `/contact/`     | Headline, email, location + local time, services, socials                                    |

`/about/` and `/works/` from the previous design redirect to `/profile/` and `/`.

Design (v4 "Ink"): warm paper (#F3EFE6), ink (#171512) and a sindoor-red accent (#C8361D); Instrument Serif headlines with italic highlights, Instrument Sans body, JetBrains Mono labels; hairline rows.

### Versions

| Version        | Where                                    | Look                                                            |
| -------------- | ---------------------------------------- | --------------------------------------------------------------- |
| v4 "Ink"       | `main` (live), saved as `version/v4-ink` | Editorial serif + mono on warm paper                            |
| v3 "Catalogue" | branch `version/v3-catalogue`            | White, Inter, lime highlight, dashed rows (abhxiz-style layout) |

To go back to a version: `git checkout main && git reset --hard version/v3-catalogue && git push --force origin main` (or promote that branch's deployment in Vercel).

## Project structure

```
src/
├── app/                    routes (App Router): page, work/[slug], profile, contact, not-found
│   ├── layout.js           html shell, fixed header, footer, analytics
│   ├── opengraph-image.js  share card
│   └── globals.css         Tailwind tokens, .headline/.row/.highlight, motion
├── components/             Header, Footer, Headline, RollingText, ProjectIndex, CursorPreview,
│                           WorkGrid, InfoRows, Gallery, VideoLoop, NextProject…
├── hooks/                  useCursorPreview, useReveal, useLocalTime
├── content/                site.js + projects.js — all editable content
├── lib/                    helpers (index rows, grid items, codes, next project)
└── assets/                 images as .webp
public/media/<slug>/        video loops: <name>.webm, <name>.mp4 fallback, <name>.webp poster
```

## Motion

- **Load:** headline lines and index rows fade up one after another (`.appear` with an inline `--i` index).
- **Rolling text:** nav links roll up letter by letter on hover (`RollingText` + `.rolling`). Screen readers get the plain word.
- **Cursor preview:** hovering a case study row shows its clip or cover in a card that eases after the cursor (`useCursorPreview`). Mouse only; off on touch screens.
- **Scroll:** stills and gallery items fade in with `data-reveal`.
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
