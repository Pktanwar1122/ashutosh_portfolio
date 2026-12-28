import site from '@/content/site';

// default share card (1200×630, made by scripts/og.py)
export const homeShareImage = {
  url: '/og/home.jpg',
  width: 1200,
  height: 630,
  alt: site.seo.title,
};

/**
 * page metadata with matching open graph and x cards. next replaces (not merges) a parent's
 * openGraph object, so every page passes the full set, image included.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = homeShareImage,
  type = 'website',
}) {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: site.name,
      locale: 'en_IN',
      title,
      description,
      url: path,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
