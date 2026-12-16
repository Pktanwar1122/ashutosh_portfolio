import Link from 'next/link';
import site from '@/content/site';
import ThemeToggle from './ThemeToggle';

function Header() {
  return (
    <header className="shell flex items-center justify-between py-4 text-[13px]">
      <Link
        href="/"
        className="link-hover flex gap-3"
        aria-label={`${site.name}, ${site.role}, home`}
      >
        <span>{site.shortName}</span>
        <span className="hidden text-mute sm:inline">{site.role}</span>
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
