import { Fragment } from 'react';
import site from '@/content/site';

function Footer() {
  const year = new Date().getFullYear();
  const links = [{ label: 'Email', href: `mailto:${site.email}` }, ...site.socials];

  return (
    <footer className="shell flex flex-wrap items-end justify-between gap-4 py-6 text-[12px]">
      <div>
        <p>
          ©{year} {site.name}
        </p>
        <p className="text-mute">{site.location}</p>
      </div>
      <p>
        {links.map((link, i) => {
          const external = link.href.startsWith('http');
          return (
            <Fragment key={link.label}>
              {i > 0 && ', '}
              <a
                href={link.href}
                className="link-hover"
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {link.label}
              </a>
            </Fragment>
          );
        })}
      </p>
    </footer>
  );
}

export default Footer;
