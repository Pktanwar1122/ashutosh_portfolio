import Link from 'next/link';
import site from '@/content/site';
import LocalTime from './LocalTime';

// mix-blend-difference keeps the header readable over light and dark imagery
function Header() {
  return (
    <header data-intro className="shell fixed inset-x-0 top-0 z-40 text-white mix-blend-difference">
      <div className="grid-12 items-baseline py-5 text-[14px]">
        <Link
          href="/"
          className="col-span-6 font-medium md:col-span-3"
          aria-label={`${site.name}, home`}
        >
          {site.name}
        </Link>
        <p className="hidden md:col-span-3 md:block">{site.role}</p>
        <p className="hidden md:col-span-3 md:block">
          {site.location.split(',')[0]}, <LocalTime />
        </p>
        <nav className="col-span-6 flex justify-end gap-5 md:col-span-3" aria-label="Main">
          {site.nav.map((item) => {
            return (
              <Link key={item.label} href={item.href} className="link-line">
                {item.label}
              </Link>
            );
          })}
          <a href={`mailto:${site.email}`} className="link-line">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
