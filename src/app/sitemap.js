import projects from '@/content/projects';
import site from '@/content/site';

export const dynamic = 'force-static';

function sitemap() {
  const routes = ['/', '/profile/', '/contact/', ...projects.map((p) => `/work/${p.slug}/`)];
  return routes.map((route) => {
    return { url: `${site.url}${route}`, lastModified: new Date() };
  });
}

export default sitemap;
