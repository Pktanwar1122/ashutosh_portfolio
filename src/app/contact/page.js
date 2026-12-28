import Headline from '@/components/Headline';
import InfoRows from '@/components/InfoRows';
import LocalTime from '@/components/LocalTime';
import site from '@/content/site';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: site.seo.contact.title,
  description: site.seo.contact.description,
  path: '/contact/',
});

const linkClass = 'link-hover text-fg underline underline-offset-4';

function ContactPage() {
  const details = [
    {
      label: 'Email',
      value: (
        <a href={`mailto:${site.email}`} className={linkClass}>
          {site.email}
        </a>
      ),
    },
    { label: 'Based in', value: site.location },
    { label: 'Local Time', value: <LocalTime /> },
    { label: 'Availability', value: site.contact.availability },
    { label: 'Working Arrangements', value: site.contact.arrangements },
  ];
  const socials = site.socials.map((social) => {
    return {
      label: social.label,
      value: (
        <a href={social.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {social.label} ↗
        </a>
      ),
    };
  });

  return (
    <div className="shell pt-10 md:pt-6">
      <Headline lines={site.headlines.contact} />

      <p className="appear mt-8 max-w-xl text-mute" style={{ '--i': 3 }}>
        {site.contact.note}
      </p>
      <a
        href={`mailto:${site.email}`}
        className="appear link-hover mt-6 inline-block text-[clamp(22px,3vw,36px)] tracking-[-0.03em] underline underline-offset-[6px]"
        style={{ '--i': 4 }}
      >
        {site.email}
      </a>

      <div className="max-w-4xl">
        <InfoRows title="Contact" rows={details} />
        <InfoRows title="Elsewhere" rows={socials} />
      </div>
    </div>
  );
}

export default ContactPage;
