import { describe, expect, it } from 'vitest';
import projects from '@/content/projects';
import site from '@/content/site';
import {
  formatCode,
  getGridItems,
  getIndexRows,
  getNextProject,
  getClientPreview,
  getMedia,
  getPreview,
  getProject,
  getProjectCode,
} from '@/lib/projects';

describe('project helpers', () => {
  it('formats catalogue codes', () => {
    expect(formatCode('N', 1)).toBe('N’001');
    expect(formatCode('A', 12)).toBe('A’012');
    expect(getProjectCode(projects[0].slug)).toBe('N’001');
  });

  it('finds a project by slug', () => {
    expect(getProject(projects[0].slug)).toBe(projects[0]);
    expect(getProject('does-not-exist')).toBeUndefined();
  });

  it('wraps from the last project back to the first', () => {
    const last = projects[projects.length - 1];
    expect(getNextProject(last.slug)).toBe(projects[0]);
  });

  it('gives every project a preview', () => {
    projects.forEach((project) => {
      const preview = getPreview(project);
      expect(preview.video ?? preview.image).toBeTruthy();
    });
  });
});

describe('home index', () => {
  const rows = getIndexRows();

  it('lists every case study first, linked, with a preview', () => {
    rows.slice(0, projects.length).forEach((row, i) => {
      expect(row.href).toBe(`/work/${projects[i].slug}/`);
      expect(row.preview).toBeTruthy();
    });
  });

  it('does not repeat clients that already have a case study', () => {
    const archive = rows.slice(projects.length).map((row) => row.title);
    expect(archive).not.toContain('Seven Burgers');
    expect(archive).not.toContain('Ministry of Textiles');
    expect(archive.every((name) => site.clients.includes(name))).toBe(true);
  });

  it('has unique keys and codes', () => {
    expect(new Set(rows.map((row) => row.key)).size).toBe(rows.length);
    expect(new Set(rows.map((row) => row.code)).size).toBe(rows.length);
  });
});

describe('home grid', () => {
  it('only uses images and links each one to its project', () => {
    getGridItems().forEach((item) => {
      expect(item.image).toBeTruthy();
      expect(item.alt).toBeTruthy();
      expect(item.href).toMatch(/^\/work\/[a-z0-9-]+\/$/);
    });
  });
});

describe('client previews', () => {
  it('gives every index row something to show on hover', () => {
    getIndexRows().forEach((row) => {
      const { video, image, text } = row.preview;
      expect(video ?? image ?? text, row.title).toBeTruthy();
    });
  });

  it('shows a name card for clients without media', () => {
    expect(getClientPreview('Cognizant')).toEqual({ text: 'Cognizant' });
  });
});

describe('home grid repeats', () => {
  it('shows each project once and never the same image twice', () => {
    const items = getGridItems();
    expect(new Set(items.map((item) => item.href)).size).toBe(items.length);
    expect(new Set(items.map((item) => item.image)).size).toBe(items.length);
  });
});

describe('drive media rule', () => {
  it('never shows a cover image inside its own gallery', () => {
    projects.forEach((project) => {
      const images = getMedia(project)
        .map((item) => item.image)
        .filter(Boolean);
      expect(images, project.slug).not.toContain(project.cover);
    });
  });

  it('previews every case study with its cover, not a clip', () => {
    projects.forEach((project) => {
      expect(getPreview(project)).toEqual({ image: project.cover, alt: project.coverAlt });
    });
  });
});
