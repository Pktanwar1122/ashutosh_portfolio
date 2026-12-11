import projects from '@/content/projects';

// find a project by its url slug
export function getProject(slug) {
  return projects.find((project) => project.slug === slug);
}

// the project after this one, wrapping back to the first
export function getNextProject(slug) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}

// 1 -> "01"
export function formatIndex(n) {
  return String(n).padStart(2, '0');
}
