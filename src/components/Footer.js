import site from '@/content/site';

// big serif sign-off linking to email, then socials and a short note
function Footer() {
  const year = new Date().getFullYear();
  const links = [{ label: 'Email', href: `mailto:${site.email}` }, ...site.socials];

  return (
    <footer className="shell mt-32 border-t border-line pt-16 pb-10">
      <a
        href={`mailto:${site.email}`}
        className="group block font-serif text-[clamp(48px,8vw,128px)] leading-[0.9]"
      >
        {site.footerCta.lead}{' '}
        <em className="text-accent transition-[padding] duration-500 ease-(--ease-out-expo) group-hover:pl-4">
          {site.footerCta.highlight}
        </em>
      </a>
      <div className="mt-14 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
        <p className="max-w-[440px] text-mute">
          {site.footerNote} © {year}.
        </p>
        <ul className="label flex gap-8">
          {links.map((link) => {
            const external = link.href.startsWith('http');
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="link-hover"
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
