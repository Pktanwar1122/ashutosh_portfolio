import site from '@/content/site';

export const dynamic = 'force-static';

function robots() {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${site.url}${process.env.NEXT_PUBLIC_BASE_PATH || ''}/sitemap.xml`,
  };
}

export default robots;
