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

// one detail value by label, e.g. getDetail(project, 'Year')
export function getDetail(project, label) {
  return project.details.find((detail) => detail.label === label)?.value;
}

// every media item across a project's sections, in page order
export function getMedia(project) {
  return project.sections.flatMap((section) => section.media ?? []);
}

// names a project goes by (title + detail values), used to match clients to case studies
export function getProjectNames(project) {
  return [project.title, ...project.details.map((detail) => detail.value)];
}

// 1 -> "01"
export function formatIndex(n) {
  return String(n).padStart(2, '0');
}

// catalogue code like the reference: ("N", 1) -> "N’001"
export function formatCode(prefix, n) {
  return `${prefix}’${String(n).padStart(3, '0')}`;
}

// a project's catalogue code, from its position in content/projects.js
export function getProjectCode(slug) {
  return formatCode('N', projects.findIndex((project) => project.slug === slug) + 1);
}

// what shows beside the cursor on the home index: always the brand's cover
export function getPreview(project) {
  return { image: project.cover, alt: project.coverAlt };
}

// a client's hover preview: their image from site.clientMedia if there is one, else a name card
export function getClientPreview(client) {
  const media = site.clientMedia?.[client];
  if (media) return { image: media, alt: client };
  return { text: client };
}

/**
 * rows for the home index: case studies first (linked, previewing their cover),
 * then clients without a case study yet (not linked, previewing their logo or a name card).
 */
export function getIndexRows() {
  const caseStudies = projects.map((project, i) => {
    return {
      key: project.slug,
      title: project.title,
      detail: project.discipline,
      code: formatCode('N', i + 1),
      href: `/work/${project.slug}/`,
      preview: getPreview(project),
    };
  });

  // skip clients already covered by a case study
  const covered = new Set(projects.flatMap(getProjectNames));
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

// tiles for the home grid: each project's cover plus its first gallery image
// one tile per project by default so the grid never repeats a project
export function getGridItems(perProject = 1) {
  return projects.flatMap((project) => {
    const images = [
      { image: project.cover, alt: project.coverAlt, subtitle: project.discipline },
      ...getMedia(project)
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
}
