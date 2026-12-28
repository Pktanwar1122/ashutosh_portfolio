import Image from 'next/image';
import ContactForm from '@/components/ContactForm';
import Headline from '@/components/Headline';
import LocalTime from '@/components/LocalTime';
import site from '@/content/site';
import portrait from '@/assets/site/portrait.webp';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: site.seo.contact.title,
  description: site.seo.contact.description,
  path: '/contact/',
});

const linkClass = 'link-hover underline underline-offset-4';

// headline, then a portrait with the note on the right, the form, and the contact details
function ContactPage() {
  const details = [
    {
      label: 'Email ID',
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
    {
      label: 'Elsewhere',
      value: (
        <span className="flex gap-5">
          {site.socials.map((social) => {
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                {social.label} ↗
              </a>
            );
          })}
        </span>
      ),
    },
  ];

  return (
    <div className="shell pt-10 md:pt-6">
      <Headline lines={site.headlines.contact} />

      <div className="mt-12 grid gap-12 md:mt-0 md:grid-cols-[1fr_200px] md:gap-x-12 lg:grid-cols-[1fr_260px] lg:gap-x-16">
        <aside className="appear md:col-start-2 md:row-start-1" style={{ '--i': 3 }}>
          <Image
            src={portrait}
            alt={`Portrait of ${site.name}`}
            placeholder="blur"
            sizes="(min-width: 768px) 260px, 60vw"
            className="h-auto w-full max-w-[260px] grayscale transition-[filter] duration-700 ease-(--ease-out-expo) hover:grayscale-0"
          />
          <p className="mt-4 max-w-[260px] text-[14px] font-semibold">{site.contact.note}</p>
        </aside>

        <div
          className="appear md:col-start-1 md:row-start-1 md:self-end lg:max-w-[880px]"
          style={{ '--i': 4 }}
        >
          <ContactForm to={site.email} />
        </div>
      </div>

      <dl className="mt-20 grid max-w-[880px] gap-x-10 gap-y-8 text-[14px] font-semibold sm:grid-cols-2 lg:grid-cols-3">
        {details.map((detail) => {
          return (
            <div key={detail.label} data-reveal>
              <dt>{detail.label}</dt>
              <dd className="mt-1 text-mute">{detail.value}</dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

export default ContactPage;
