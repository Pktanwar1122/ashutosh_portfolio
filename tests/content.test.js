import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import projects from '@/content/projects';
import site from '@/content/site';

import { getMedia } from '@/lib/projects';

describe('projects content', () => {
  it('has unique, url-safe slugs', () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    slugs.forEach((slug) => {
      expect(slug).toMatch(/^[a-z0-9-]+$/);
    });
  });

  it.each(projects.map((project) => [project.slug, project]))(
    '%s has every required field',
    (_slug, project) => {
      ['title', 'category', 'discipline', 'coverAlt'].forEach((field) => {
        expect(project[field], field).toBeTruthy();
      });
      expect(project.cover).toBeTruthy();
      expect(project.details.length).toBeGreaterThan(0);
      expect(project.sections.length).toBeGreaterThan(0);
    },
  );

  it.each(projects.map((project) => [project.slug, project]))(
    '%s media items have alt text and real files',
    (_slug, project) => {
      getMedia(project).forEach((item) => {
        expect(item.alt, 'alt text').toBeTruthy();
        if (item.video) {
          // each loop ships as webm + mp4 fallback + webp poster
          ['webm', 'mp4', 'webp'].forEach((ext) => {
            expect(existsSync(`public${item.video}.${ext}`), `${item.video}.${ext}`).toBe(true);
          });
        } else {
          expect(item.image, 'image').toBeTruthy();
        }
      });
    },
  );
});

describe('write-ups', () => {
  it.each(projects.map((project) => [project.slug, project]))(
    '%s has real copy: no placeholders, no empty details, no placement notes',
    (_slug, project) => {
      project.details.forEach((detail) => {
        expect(detail.value, detail.label).toBeTruthy();
      });
      project.sections.forEach((section) => {
        expect(section.body.length, section.title).toBeGreaterThan(0);
        section.body.forEach((paragraph) => {
          expect(paragraph).not.toMatch(/placeholder|\[insert|write-up in progress/i);
        });
      });
    },
  );
});

describe('site content', () => {
  it('lists clients without duplicates', () => {
    expect(new Set(site.clients).size).toBe(site.clients.length);
  });

  it('only links to internal pages or full urls', () => {
    site.nav.forEach((item) => {
      expect(item.href).toMatch(/^\//);
    });
    site.socials.forEach((social) => {
      expect(social.href).toMatch(/^https:\/\//);
    });
  });
});
