import Link from 'next/link';
import site from '@/content/site';
import RollingText from './RollingText';

// fixed top bar: serif wordmark left; profile, role, city + time zone and contact right
function Header() {
  const [profile, contact] = site.nav;

  return (
    <header className="shell fixed inset-x-0 top-0 z-40 flex h-header items-center justify-between border-b border-line bg-bg">
      <Link
        href="/"
        className="font-serif text-[24px] leading-none italic"
        aria-label={`${site.name}, home`}
      >
        <RollingText>{site.shortName}</RollingText>
      </Link>

      <nav
        className="label flex flex-col items-end gap-1 md:flex-row md:items-center md:gap-10"
        aria-label="Main"
      >
        <div className="flex items-center gap-3">
          <Link href={profile.href}>
            <RollingText>{profile.label}</RollingText>
          </Link>
          <span className="hidden text-mute md:inline">{site.role}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden md:inline">{site.city}</span>
          <span className="hidden rounded-full border border-fg px-2 py-0.5 md:inline">
            {site.utcOffset}
          </span>
          <Link href={contact.href}>
            <RollingText>{contact.label}</RollingText>
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Header;
