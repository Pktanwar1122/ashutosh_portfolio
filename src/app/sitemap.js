import projects from '@/content/projects';
import site from '@/content/site';

export const dynamic = 'force-static';

function sitemap() {
  const base = `${site.url}${process.env.NEXT_PUBLIC_BASE_PATH || ''}`;
  const routes = ['/', '/about/', ...projects.map((p) => `/work/${p.slug}/`)];
  return routes.map((route) => {
    return { url: `${base}${route}`, lastModified: new Date() };
  });
}

export default sitemap;
