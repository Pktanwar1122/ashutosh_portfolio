import site from '@/content/site';

// centred social links, then a short note about ashutosh
function Footer() {
  const year = new Date().getFullYear();
  const links = [{ label: 'Email', href: `mailto:${site.email}` }, ...site.socials];

  return (
    <footer className="shell flex flex-col items-center gap-14 pt-24 pb-12 text-[13px]">
      <ul className="flex gap-10">
        {links.map((link) => {
          const external = link.href.startsWith('http');
          return (
            <li key={link.label}>
              <a
                href={link.href}
                className="link-hover underline underline-offset-4"
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {link.label}
              </a>
            </li>
          );
        })}
      </ul>
      <p className="max-w-[420px]">
        {site.footerNote} © {year}.
      </p>
    </footer>
  );
}

export default Footer;
