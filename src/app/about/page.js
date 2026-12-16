import Image from 'next/image';
import projects from '@/content/projects';
import site from '@/content/site';
import portrait from '@/assets/site/portrait.webp';

export const metadata = {
  title: 'About',
  description: site.bio[0],
  alternates: { canonical: '/about/' },
};

// one cv-style section: label on top, rows of "left | right" below
function AboutSection({ title, rows }) {
  return (
    <section className="py-6" data-reveal>
      <h2 className="mb-4 text-[16px]">{title}</h2>
      <ul className="space-y-2.5 text-[13px]">
        {rows.map((row) => {
          return (
            <li
              key={`${row.left}-${row.right}`}
              className="grid grid-cols-[6.5rem_1fr] gap-3 sm:grid-cols-[8rem_1fr]"
            >
              <span className="text-mute">{row.left}</span>
              <span>{row.right}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function AboutPage() {
  const work = projects.map((project) => {
    return { left: project.year, right: `${project.title}  |  ${project.client}` };
  });
  const capabilities = site.capabilities.map((item, i) => {
    return { left: String(i + 1).padStart(2, '0'), right: item };
  });
  const clients = site.clients.map((name, i) => {
    return { left: String(i + 1).padStart(2, '0'), right: name };
  });

  return (
    <div className="shell pt-10 pb-16 md:pt-16">
      <h1 className="title">About</h1>

      <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-[1fr_2fr]">
        <div className="relative aspect-[3/4] w-[200px] overflow-hidden bg-line md:w-[240px]">
          <Image
            src={portrait}
            alt={`Portrait of ${site.name}`}
            fill
            priority
            placeholder="blur"
            sizes="240px"
            className="object-cover grayscale"
          />
        </div>

        <div className="max-w-[60ch] space-y-8 text-[14px]">
          <div>
            <p>Contact</p>
            <a href={`mailto:${site.email}`} className="link-hover mt-1 inline-block text-accent">
              {site.email}
            </a>
          </div>
          <p>
            Based in {site.location}. Practising since {site.established}.
          </p>
          <div className="space-y-4 leading-relaxed">
            {site.bio.map((paragraph) => {
              return <p key={paragraph.slice(0, 32)}>{paragraph}</p>;
            })}
          </div>
        </div>
      </div>

      <hr className="my-12 border-line md:my-16" />

      <div className="grid gap-x-10 md:grid-cols-2">
        <div>
          <AboutSection title="Selected work" rows={work} />
          <AboutSection title="Capabilities" rows={capabilities} />
        </div>
        <AboutSection title="Clients & collaborators" rows={clients} />
      </div>

      {site.resumeUrl && (
        <a
          href={site.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="link-hover mt-10 inline-block text-[13px]"
        >
          Download résumé ↗
        </a>
      )}
    </div>
  );
}

export default AboutPage;
