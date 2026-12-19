import Headline from '@/components/Headline';
import InfoRows from '@/components/InfoRows';
import LocalTime from '@/components/LocalTime';
import site from '@/content/site';

export const metadata = {
  title: 'Contact',
  description: `Get in touch with ${site.name} for creative direction, campaigns and brand work.`,
  alternates: { canonical: '/contact/' },
};

function ContactPage() {
  const details = [
    { label: 'Based in', value: site.location },
    { label: 'Local time', value: <LocalTime /> },
    { label: 'Available for', value: site.contact.services.join(', ') },
  ];
  const socials = site.socials.map((social) => {
    return {
      label: social.label,
      value: (
        <a
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          className="label link-hover"
        >
          Open profile <span aria-hidden="true">↗</span>
        </a>
      ),
    };
  });

  return (
    <div className="shell pt-10 md:pt-6">
      <Headline lines={site.headlines.contact} />

      <p className="appear mt-10 max-w-xl text-[17px]" style={{ '--i': 3 }}>
        {site.contact.note}
      </p>
      <a
        href={`mailto:${site.email}`}
        className="appear mt-6 inline-block font-serif text-[clamp(32px,4.4vw,64px)] leading-none text-accent italic underline decoration-1 underline-offset-8 transition-colors hover:text-fg"
        style={{ '--i': 4 }}
      >
        {site.email}
      </a>

      <div className="max-w-4xl">
        <InfoRows title="Details" rows={details} />
        <InfoRows title="Elsewhere" rows={socials} />
      </div>
    </div>
  );
}

export default ContactPage;
