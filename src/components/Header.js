import Link from 'next/link';
import site from '@/content/site';
import ThemeToggle from './ThemeToggle';

function Header() {
  return (
    <header className="shell flex items-center justify-between py-4 text-[13px]">
      <Link href="/" className="link-hover" aria-label={`${site.name}, home`}>
        {site.shortName}
      </Link>
      <nav className="flex items-center gap-4 sm:gap-5" aria-label="Main">
        {site.nav.map((item) => {
          return (
            <Link key={item.label} href={item.href} className="link-hover">
              {item.label}
            </Link>
          );
        })}
        <ThemeToggle />
      </nav>
    </header>
  );
}

export default Header;
