import Link from 'next/link';
import site from '@/content/site';
import RollingText from './RollingText';

// fixed top bar: wordmark left; profile, role, location badge and contact right
function Header() {
  const [profile, contact] = site.nav;

  return (
    <header className="shell fixed inset-x-0 top-0 z-40 flex h-header items-center justify-between bg-bg">
      <Link href="/" className="text-[15px]" aria-label={`${site.name}, home`}>
        <RollingText>{site.shortName}</RollingText>
      </Link>

      <nav
        className="flex flex-col items-end gap-1 text-[13px] md:flex-row md:items-center md:gap-10"
        aria-label="Main"
      >
        <div className="flex items-center gap-2">
          <Link href={profile.href}>
            <RollingText>{profile.label}</RollingText>
          </Link>
          <span className="hidden text-mute md:inline">{site.role}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden md:inline">Based in {site.city}</span>
          <span className="hidden bg-fg px-1 text-bg md:inline">{site.utcOffset}</span>
          <Link href={contact.href}>
            <RollingText>{contact.label}</RollingText>
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Header;
