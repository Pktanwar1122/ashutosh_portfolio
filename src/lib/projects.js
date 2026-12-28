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

// one detail value by label, e.g. getDetail(project, 'Year')
export function getDetail(project, label) {
  return project.details.find((detail) => detail.label === label)?.value;
}

// every gallery item of a project, in page order
export function getMedia(project) {
  return project.gallery.flat();
}

// 1 -> "01"
export function formatIndex(n) {
  return String(n).padStart(2, '0');
}

// catalogue code: ("N", 1) -> "N’001"
export function formatCode(prefix, n) {
  return `${prefix}’${String(n).padStart(3, '0')}`;
}

// a project's catalogue code, from its position in content/projects.js
export function getProjectCode(slug) {
  return formatCode('N', projects.findIndex((project) => project.slug === slug) + 1);
}

// rows for the home index, in project order; each previews its cover on hover
export function getIndexRows() {
  return projects.map((project, i) => {
    return {
      key: project.slug,
      title: project.title,
      detail: project.discipline,
      code: formatCode('N', i + 1),
      href: `/work/${project.slug}/`,
      preview: { image: project.cover, alt: project.coverAlt },
    };
  });
}

// tiles for the stills grid under the index: one cover per project, in project order
export function getGridItems() {
  return projects.map((project) => {
    return {
      key: project.slug,
      href: `/work/${project.slug}/`,
      title: project.title,
      subtitle: project.discipline,
      image: project.cover,
      alt: project.coverAlt,
    };
  });
}

// share image for a project page, made by scripts/og.py at 1200×630
export function getShareImage(project) {
  return `/og/${project.slug}.jpg`;
}
