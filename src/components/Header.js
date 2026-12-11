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
          className="flex items-center gap-4 text-[13px] sm:gap-5 sm:text-[15px] md:gap-9 md:text-[18px]"
          aria-label="Main"
        >
          <Link href="/about/" className="link-line">
            About
          </Link>
          <a href={site.resumeUrl} className="link-line">
            Résumé
          </a>
          <a
            href={`mailto:${site.email}`}
            className="underline decoration-[1.5px] underline-offset-[7px] hover:opacity-60"
          >
            Contact ↗
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
