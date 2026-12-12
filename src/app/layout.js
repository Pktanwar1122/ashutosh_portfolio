import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import Footer from '@/components/Footer';
import RevealObserver from '@/components/RevealObserver';
import site from '@/content/site';
import { withBase } from '@/lib/paths';
import './globals.css';

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.seo.title, template: `%s — ${site.name}` },
  description: site.seo.description,
  openGraph: { type: 'website', title: site.seo.title, description: site.seo.description },
  twitter: { card: 'summary_large_image' },
  icons: { icon: withBase('/favicon.svg') },
  alternates: { canonical: '/' },
};

export const viewport = { themeColor: '#f4f3ef' };

function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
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
