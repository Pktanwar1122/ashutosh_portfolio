import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import projects from '@/content/projects';
import site from '@/content/site';

const LAYOUTS = ['full', 'half', 'third', 'inset'];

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
      ['title', 'category', 'discipline', 'client', 'role', 'scope', 'year', 'coverAlt'].forEach(
        (field) => {
          expect(project[field], field).toBeTruthy();
        },
      );
      expect(project.cover).toBeTruthy();
      expect(project.body.length).toBeGreaterThan(0);
    },
  );

  it.each(projects.map((project) => [project.slug, project]))(
    '%s gallery items have alt text, a valid layout and real media',
    (_slug, project) => {
      (project.gallery ?? []).forEach((item) => {
        expect(item.alt, 'alt text').toBeTruthy();
        if (item.layout) expect(LAYOUTS).toContain(item.layout);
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
