import Image from 'next/image';
import { notFound } from 'next/navigation';
import Gallery from '@/components/Gallery';
import NextProject from '@/components/NextProject';
import SectionHead from '@/components/SectionHead';
import JsonLd from '@/components/JsonLd';
import site from '@/content/site';
import projects from '@/content/projects';
import { getProject, getNextProject, formatIndex } from '@/lib/projects';

// only the slugs listed in content/projects.js exist
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => {
    return { slug: project.slug };
  });
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: `${project.title} — ${project.discipline}.`,
    alternates: { canonical: `/work/${project.slug}/` },
    openGraph: { images: [{ url: (project.hero ?? project.cover).src, alt: project.coverAlt }] },
  };
}

async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const number = projects.indexOf(project) + 1;
  const next = getNextProject(slug);
  const hero = project.hero ?? project.cover;
  const heroAlt = project.heroAlt ?? project.coverAlt;
  const meta = [
    { label: 'Client', value: project.client },
    { label: 'Role', value: project.role },
    { label: 'Scope', value: project.scope },
    { label: 'Year', value: project.year },
  ];

  return (
    <>
      <article>
        <header className="shell pt-16 md:pt-24">
          <div className="grid-12 label" data-intro>
            <p className="col-span-6 md:col-span-3">(Case study {formatIndex(number)})</p>
            <p className="col-span-6 text-right md:col-span-3 md:col-start-10">
              {project.discipline}
            </p>
          </div>

          <h1
            className="mt-14 mb-16 max-w-[14ch] text-[clamp(48px,8.4vw,148px)] leading-[0.92] font-normal tracking-[-0.055em] md:mt-20"
            aria-label={project.title}
          >
            {project.title.split(' ').map((word, i) => {
              return (
                <span
                  key={`${word}-${i}`}
                  aria-hidden="true"
                  className="inline-block overflow-hidden pb-[0.06em] align-top"
                >
                  <span
                    data-intro="word"
                    style={{ '--delay': `${120 + i * 70}ms` }}
                    className="inline-block"
                  >
                    {word}
                  </span>
                  {' '}
                </span>
              );
            })}
          </h1>

          <dl
            className="grid-12 gap-y-6 border-t border-line pt-4 pb-10"
            data-intro
            style={{ '--delay': '450ms' }}
          >
            {meta.map((item) => {
              return (
                <div key={item.label} className="col-span-6 md:col-span-3">
                  <dt className="label">{item.label}</dt>
                  <dd className="mt-1.5 text-[15px]">{item.value}</dd>
                </div>
              );
            })}
          </dl>
        </header>

        <div className="shell">
          <div className="relative aspect-[16/9] overflow-hidden bg-line" data-reveal="image">
            <Image
              src={hero}
              alt={heroAlt}
              fill
              priority
              sizes="100vw"
              placeholder="blur"
              className="object-cover"
            />
          </div>
        </div>

        <section className="shell py-24 md:py-36">
          <SectionHead title="(Overview)" className="mb-10" />
          <div className="grid-12 gap-y-6">
            <div
              className="col-span-12 space-y-6 text-[clamp(20px,1.9vw,28px)] leading-[1.32] tracking-[-0.02em] text-balance md:col-span-7 md:col-start-4"
              data-reveal
            >
              {project.draft && (
                <p className="label inline-block rounded-full border border-line px-3 py-1">
                  Content in progress
                </p>
              )}
              {project.body.map((paragraph) => {
                return <p key={paragraph.slice(0, 32)}>{paragraph}</p>;
              })}
            </div>
          </div>

          {project.stat && (
            <div className="grid-12 mt-24 md:mt-36" data-reveal>
              <div className="col-span-12 md:col-span-9 md:col-start-4">
                <p className="text-[clamp(72px,11vw,184px)] leading-[0.85] tracking-[-0.06em] tabular-nums">
                  {project.stat.from}
                  <span className="mx-[0.12em] font-serif tracking-normal text-mute">→</span>
                  <span data-count={project.stat.to}>{project.stat.to}</span>
                </p>
                <p className="label mt-5">{project.stat.label}</p>
              </div>
            </div>
          )}
        </section>

        <Gallery items={project.gallery} title={project.title} />
      </article>

      <NextProject project={next} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: project.title,
          about: project.discipline,
          dateCreated: project.year,
          creator: { '@type': 'Person', name: site.name },
          image: `${site.url}${(project.hero ?? project.cover).src}`,
        }}
      />
    </>
  );
}

export default ProjectPage;
