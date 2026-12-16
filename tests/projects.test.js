import { describe, expect, it } from 'vitest';
import projects from '@/content/projects';
import { formatIndex, getCategories, getNextProject, getProject } from '@/lib/projects';

describe('project helpers', () => {
  it('pads indexes to two digits', () => {
    expect(formatIndex(1)).toBe('01');
    expect(formatIndex(12)).toBe('12');
  });

  it('finds a project by slug', () => {
    expect(getProject(projects[0].slug)).toBe(projects[0]);
    expect(getProject('does-not-exist')).toBeUndefined();
  });

  it('wraps from the last project back to the first', () => {
    const last = projects[projects.length - 1];
    expect(getNextProject(last.slug)).toBe(projects[0]);
  });

  it('lists each category once', () => {
    const categories = getCategories();
    expect(new Set(categories).size).toBe(categories.length);
  });
});
