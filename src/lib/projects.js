import projects from '@/content/projects';
import site from '@/content/site';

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

// catalogue code: ("№", 1) -> "№ 01"
export function formatCode(prefix, n) {
  return `${prefix} ${String(n).padStart(2, '0')}`;
}

// a project's catalogue code, from its position in content/projects.js
export function getProjectCode(slug) {
  return formatCode('№', projects.findIndex((project) => project.slug === slug) + 1);
}

// what shows beside the cursor on the home index: the project's clip, else its cover
export function getPreview(project) {
  if (project.preview?.video) return { video: project.preview.video, alt: project.title };
  return { image: project.cover, alt: project.coverAlt };
}

// a client's hover preview: their image from site.clientMedia if there is one, else a name card
export function getClientPreview(client) {
  const media = site.clientMedia?.[client];
  if (media) return { image: media, alt: client };
  return { text: client };
}

/**
 * rows for the home index: case studies first (linked, previewing their clip or cover),
 * then clients without a case study yet (not linked, previewing their logo or a name card).
 */
export function getIndexRows() {
  const caseStudies = projects.map((project, i) => {
    return {
      key: project.slug,
      title: project.title,
      detail: project.discipline,
      code: formatCode('№', i + 1),
      href: `/work/${project.slug}/`,
      preview: getPreview(project),
    };
  });

  // skip clients already covered by a case study
  const covered = new Set(projects.flatMap((project) => [project.client, project.title]));
  const archive = site.clients
    .filter((client) => ![...covered].some((name) => name.includes(client)))
    .map((client, i) => {
      return {
        key: client,
        title: client,
        detail: 'Client',
        code: formatCode('A', i + 1),
        preview: getClientPreview(client),
      };
    });

  return [...caseStudies, ...archive];
}

// tiles for the home grid: each project's cover plus its first gallery image,
// trimmed to full rows of three so the grid never ends on a half-empty row
export function getGridItems(perProject = 2) {
  const items = projects.flatMap((project) => {
    const images = [
      { image: project.cover, alt: project.coverAlt, subtitle: project.discipline },
      ...(project.gallery ?? [])
        // skip the cover if it also opens the gallery
        .filter((item) => item.image && item.image !== project.cover)
        .map((item) => {
          return { image: item.image, alt: item.alt, subtitle: item.caption ?? item.alt };
        }),
    ].slice(0, perProject);

    return images.map((item, i) => {
      return {
        key: `${project.slug}-${i}`,
        href: `/work/${project.slug}/`,
        title: project.title,
        subtitle: item.subtitle,
        image: item.image,
        alt: item.alt,
      };
    });
  });
  return items.slice(0, items.length - (items.length % 3));
}
