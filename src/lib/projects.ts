import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

/** All projects, ordered by their `order` field. */
export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection('projects');
  return projects.sort((a, b) => a.data.order - b.data.order);
}

/** The project after `current`, wrapping to the first. */
export function getNextProject(projects: Project[], current: Project): Project {
  const index = projects.findIndex((p) => p.id === current.id);
  return projects[(index + 1) % projects.length]!;
}

/** Two-digit index label, e.g. 1 -> "01". */
export function formatIndex(n: number): string {
  return String(n).padStart(2, '0');
}
