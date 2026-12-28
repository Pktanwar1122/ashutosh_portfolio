import { describe, expect, it } from 'vitest';
import projects from '@/content/projects';
import {
  formatCode,
  getGridItems,
  getIndexRows,
  getNextProject,
  getProject,
  getProjectCode,
} from '@/lib/projects';

describe('project helpers', () => {
  it('formats catalogue codes', () => {
    expect(formatCode('N', 1)).toBe('N’001');
    expect(formatCode('N', 10)).toBe('N’010');
    expect(getProjectCode('new-delhi-marathon')).toBe('N’001');
    expect(getProjectCode('dhanda-nyoliwala')).toBe('N’010');
  });

  it('finds a project by slug', () => {
    expect(getProject(projects[0].slug)).toBe(projects[0]);
    expect(getProject('does-not-exist')).toBeUndefined();
  });

  it('links each project to the next and wraps from N’010 to N’001', () => {
    expect(getNextProject('new-delhi-marathon').slug).toBe('weave-the-future');
    expect(getNextProject('currynama').slug).toBe('letape-mysuru');
    expect(getNextProject('dhanda-nyoliwala').slug).toBe('new-delhi-marathon');
  });
});

describe('home index', () => {
  const rows = getIndexRows();

  it('lists only the case studies, in order, linked and previewing their cover', () => {
    expect(rows).toHaveLength(projects.length);
    rows.forEach((row, i) => {
      expect(row.href).toBe(`/work/${projects[i].slug}/`);
      expect(row.preview.image).toBe(projects[i].cover);
      expect(row.detail).toBe(projects[i].discipline);
    });
  });

  it('has unique keys and codes', () => {
    expect(new Set(rows.map((row) => row.key)).size).toBe(rows.length);
    expect(new Set(rows.map((row) => row.code)).size).toBe(rows.length);
  });
});

describe('home grid', () => {
  it('shows each project’s cover once, in project order', () => {
    const items = getGridItems();
    expect(items.map((item) => item.href)).toEqual(
      projects.map((project) => `/work/${project.slug}/`),
    );
    expect(new Set(items.map((item) => item.image)).size).toBe(items.length);
  });
});
