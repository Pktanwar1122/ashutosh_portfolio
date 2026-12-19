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
          className="link-hover text-fg underline underline-offset-4"
        >
          Open profile ↗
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
        <InfoRows title="Details" rows={details} />
        <InfoRows title="Elsewhere" rows={socials} />
      </div>
    </div>
  );
}

export default ContactPage;
