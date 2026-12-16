import LocalTime from '@/components/LocalTime';
import site from '@/content/site';

export const metadata = {
  title: 'Contact',
  description: `Get in touch with ${site.name} for creative direction, campaigns and brand work.`,
  alternates: { canonical: '/contact/' },
};

function ContactRow({ label, children }) {
  return (
    <div className="grid gap-2 border-t border-line py-5 sm:grid-cols-[10rem_1fr]" data-reveal>
      <p className="text-[12px] text-mute">{label}</p>
      <div className="text-[14px]">{children}</div>
    </div>
  );
}

function ContactPage() {
  return (
    <div className="shell pt-10 pb-16 md:pt-16">
      <h1 className="title">Contact</h1>
      <p className="mt-6 max-w-[52ch] text-[14px] leading-relaxed">{site.contact.note}</p>

      <a
        href={`mailto:${site.email}`}
        className="link-hover mt-12 mb-14 inline-block text-[clamp(22px,4.5vw,48px)] leading-none font-semibold tracking-[-0.05em] break-all text-accent md:mt-16"
      >
        {site.email} ↗
      </a>

      <div className="max-w-[56rem]">
        <ContactRow label="Social">
          <ul className="space-y-1">
            {site.socials.map((social) => {
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-hover"
                  >
                    {social.label} ↗
                  </a>
                </li>
              );
            })}
          </ul>
        </ContactRow>
        <ContactRow label="Based in">
          <p>{site.location}</p>
          <LocalTime className="mt-1 block text-[12px] text-mute" />
        </ContactRow>
        <ContactRow label="Available for">
          <ul className="space-y-1">
            {site.contact.services.map((service) => {
              return <li key={service}>{service}</li>;
            })}
          </ul>
        </ContactRow>
        {site.resumeUrl && (
          <ContactRow label="Résumé">
            <a
              href={site.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-hover"
            >
              Download PDF ↗
            </a>
          </ContactRow>
        )}
      </div>
    </div>
  );
}

export default ContactPage;
