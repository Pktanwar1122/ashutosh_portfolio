import Header from '@/components/Header';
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
};

export const viewport = { themeColor: '#f4f3ef' };

function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {/* flag js early so scroll-reveal styles apply before first paint */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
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
      </body>
    </html>
  );
}

export default RootLayout;
