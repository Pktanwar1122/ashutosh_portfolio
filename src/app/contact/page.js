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

// three columns: headline left with the portrait on the far right, form in the middle,
// contact details across the middle and right columns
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
    <div className="shell grid gap-x-10 pt-10 md:grid-cols-2 md:pt-6 lg:grid-cols-3">
      {/* row 1: headline left, small portrait and note pinned to the right edge */}
      <div className="lg:col-span-2">
        <Headline lines={site.headlines.contact} />
      </div>
      <aside
        className="appear mt-10 w-full max-w-[220px] md:mt-0 md:justify-self-end lg:row-span-2"
        style={{ '--i': 3 }}
      >
        <Image
          src={portrait}
          alt={`Portrait of ${site.name}`}
          placeholder="blur"
          sizes="220px"
          className="h-auto w-full grayscale transition-[filter] duration-700 ease-(--ease-out-expo) hover:grayscale-0"
        />
        <p className="mt-3 text-[14px] font-semibold">{site.contact.note}</p>
      </aside>

      {/* row 2: the form in the middle column, roughly 340px below the nav whatever the portrait's height */}
      <div
        className="appear mt-16 md:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-start-2 lg:mt-24"
        style={{ '--i': 4 }}
      >
        <ContactForm to={site.email} />
      </div>

      {/* row 3: details in the middle and right columns */}
      <dl className="mt-20 grid gap-x-10 gap-y-8 text-[14px] font-semibold sm:grid-cols-2 md:col-span-2 lg:col-start-2">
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
