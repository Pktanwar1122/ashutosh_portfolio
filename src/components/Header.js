import Link from 'next/link';
import site from '@/content/site';

// static header: wordmark left, nav right, hairline rule below
function Header() {
  return (
    <header data-intro className="shell">
      <div className="flex items-center justify-between border-b border-line py-6 md:py-8">
        <Link
          href="/"
          className="text-[13px] font-medium tracking-[0.04em] uppercase sm:text-[15px] md:text-[18px]"
          aria-label={`${site.name}, home`}
        >
          {site.name}®
        </Link>
        <nav
          className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1 text-[13px] sm:gap-x-6 sm:text-[15px] md:gap-x-9 md:text-[18px]"
          aria-label="Main"
        >
          {site.nav.map((item) => {
            return (
              <Link key={item.label} href={item.href} className="link-line">
                {item.label}
              </Link>
            );
          })}
          {site.resumeUrl && (
            <a
              href={site.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-line"
            >
              Résumé
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;
