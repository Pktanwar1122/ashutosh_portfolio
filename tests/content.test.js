import { existsSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import projects from '@/content/projects';
import site from '@/content/site';
import { getMedia, getShareImage } from '@/lib/projects';

const bySlug = projects.map((project) => [project.slug, project]);

describe('projects content', () => {
  it('follows the brief’s sequence', () => {
    expect(projects.map((project) => project.title)).toEqual([
      'Cognizant New Delhi Marathon',
      'Weave the Future',
      'Seven Burgers',
      'Main Mission',
      'CurryNama by Seven Seas',
      'L’Étape Mysuru by Tour de France',
      'Appu G',
      'Mumbai Half Marathon',
      'Kailash Kher',
      'Dhanda Nyoliwala',
    ]);
  });

  it('has unique, url-safe slugs', () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    slugs.forEach((slug) => expect(slug).toMatch(/^[a-z0-9-]+$/));
  });

  it.each(bySlug)('%s has every required field', (_slug, project) => {
    ['title', 'discipline', 'seoTitle', 'description', 'coverAlt'].forEach((field) => {
      expect(project[field], field).toBeTruthy();
    });
    expect(project.cover).toBeTruthy();
    expect(project.intro.length).toBeGreaterThan(0);
    expect(project.gallery.length).toBeGreaterThan(0);
    expect(existsSync(`public${getShareImage(project)}`), 'share image').toBe(true);
  });

  it.each(bySlug)('%s gallery rows hold one to three items', (_slug, project) => {
    project.gallery.forEach((row) => {
      expect(row.length).toBeGreaterThanOrEqual(1);
      expect(row.length).toBeLessThanOrEqual(3);
    });
  });

  it.each(bySlug)('%s media have alt text and real files', (_slug, project) => {
    getMedia(project).forEach((item) => {
      expect(item.alt, 'alt text').toBeTruthy();
      if (item.video) {
        // each clip ships as webm + mp4 fallback + webp poster, with its size known
        ['webm', 'mp4', 'webp'].forEach((ext) => {
          expect(existsSync(`public${item.video}.${ext}`), `${item.video}.${ext}`).toBe(true);
        });
        expect(item.width * item.height).toBeGreaterThan(0);
      } else {
        expect(item.image, 'image').toBeTruthy();
      }
    });
  });

  it.each(bySlug)('%s never repeats a photo or video, cover included', (_slug, project) => {
    const keys = [project.cover, ...getMedia(project).map((item) => item.video ?? item.image)];
    expect(new Set(keys).size).toBe(keys.length);
  });

  it.each(bySlug)('%s brings a video in early when it has any', (_slug, project) => {
    const media = getMedia(project);
    const first = media.findIndex((item) => item.video);
    if (first !== -1) expect(first).toBeLessThan(4);
  });

  it('uses every video file that was encoded', () => {
    const used = new Set(
      projects
        .flatMap(getMedia)
        .map((item) => item.video)
        .filter(Boolean),
    );
    readdirSync('public/media').forEach((slug) => {
      readdirSync(`public/media/${slug}`)
        .filter((file) => file.endsWith('.mp4'))
        .forEach((file) => expect(used).toContain(`/media/${slug}/${file.slice(0, -4)}`));
    });
  });
});

describe('write-ups', () => {
  it.each(bySlug)('%s has real copy and no empty details', (_slug, project) => {
    project.details.forEach((detail) => expect(detail.value, detail.label).toBeTruthy());
    project.intro.forEach((paragraph) => {
      expect(paragraph).not.toMatch(/placeholder|\[insert|project description|media sequence/i);
    });
  });

  it('puts the lime highlight on the last result only', () => {
    projects
      .filter((project) => project.stats)
      .forEach((project) => {
        expect(project.stats).toHaveLength(3);
        expect(project.stats.map((stat) => Boolean(stat.highlight))).toEqual([false, false, true]);
      });
  });

  it('shows results for the four projects in the brief', () => {
    const withStats = projects.filter((project) => project.stats).map((project) => project.slug);
    expect(withStats.sort()).toEqual(
      ['main-mission', 'mumbai-half-marathon', 'new-delhi-marathon', 'weave-the-future'].sort(),
    );
  });
});

describe('site content', () => {
  it('links every client to an existing case study', () => {
    const slugs = projects.map((project) => project.slug);
    expect(site.clients).toHaveLength(12);
    site.clients.forEach((client) => expect(slugs, client.name).toContain(client.slug));
  });

  it('has no placeholder copy', () => {
    [...site.bio, site.intro, site.footerNote, site.contact.note].forEach((text) => {
      expect(text).not.toMatch(/placeholder|todo/i);
    });
  });

  it('only links to internal pages or full urls', () => {
    site.nav.forEach((item) => expect(item.href).toMatch(/^\//));
    site.socials.forEach((social) => expect(social.href).toMatch(/^https:\/\//));
  });
});
