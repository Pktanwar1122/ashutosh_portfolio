import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import RevealObserver from '@/components/RevealObserver';
import site from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import { withBase } from '@/lib/paths';
import './globals.css';

// site defaults; each page sets its own title, description and share card via pageMetadata
export const metadata = {
  metadataBase: new URL(site.url),
  ...pageMetadata({ title: site.seo.title, description: site.seo.description, path: '/' }),
  icons: { icon: withBase('/favicon.svg'), apple: withBase('/apple-touch-icon.png') },
};

export const viewport = { themeColor: '#ffffff' };

function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex min-h-svh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-fg focus:px-3 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex flex-1 flex-col pt-header">
          {children}
        </main>
        <Footer />
        <RevealObserver />
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: site.name,
            jobTitle: site.role,
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'New Delhi',
              addressCountry: 'IN',
            },
            url: site.url,
            email: `mailto:${site.email}`,
            sameAs: site.socials.map((social) => social.href),
          }}
        />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

export default RootLayout;
