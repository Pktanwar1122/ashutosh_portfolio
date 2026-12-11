import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * One markdown file per project in src/content/projects.
 * Frontmatter is validated here, so a missing field fails the build instead of breaking a page.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // short line shown under the title in grids and lists
      discipline: z.string(),
      client: z.string(),
      role: z.string(),
      scope: z.string(),
      year: z.string(),
      // lower numbers appear first
      order: z.number().int(),
      cover: image(),
      coverAlt: z.string(),
      // optional wider image for the case study header; falls back to cover
      hero: image().optional(),
      heroAlt: z.string().optional(),
      stat: z
        .object({
          from: z.string(),
          to: z.string(),
          label: z.string(),
        })
        .optional(),
      gallery: z
        .array(
          z.object({
            image: image(),
            alt: z.string(),
            caption: z.string().optional(),
            // full = edge to edge, half = two per row, inset = narrower centred
            layout: z.enum(['full', 'half', 'inset']).default('full'),
            // shows a play icon; swap image for a real video later
            isVideo: z.boolean().default(false),
          }),
        )
        .default([]),
      // marks projects still waiting on real copy and media
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };
