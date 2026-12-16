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

// unique categories in display order, for the works filter
export function getCategories() {
  return [...new Set(projects.map((project) => project.category))];
}

// images for the home strip: each project's cover plus its first few gallery images
export function getStripItems(perProject = 3) {
  return projects.flatMap((project) => {
    const images = [
      { image: project.cover, alt: project.coverAlt },
      ...(project.gallery ?? []).filter((item) => item.image),
    ].slice(0, perProject);

    return images.map((item, i) => {
      return {
        key: `${project.slug}-${i}`,
        href: `/work/${project.slug}/`,
        title: project.title,
        image: item.image,
        alt: item.alt,
      };
    });
  });
}
