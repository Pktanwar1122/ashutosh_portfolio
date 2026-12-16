import Image from 'next/image';
import { notFound } from 'next/navigation';
import Gallery from '@/components/Gallery';
import NextProject from '@/components/NextProject';
import JsonLd from '@/components/JsonLd';
import projects from '@/content/projects';
import site from '@/content/site';
import { getProject, getNextProject } from '@/lib/projects';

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

  const next = getNextProject(slug);
  const hero = project.hero ?? project.cover;
  const heroAlt = project.heroAlt ?? project.coverAlt;
  const meta = [
    project.discipline,
    `Client: ${project.client}`,
    `Role: ${project.role}`,
    project.year,
  ];

  return (
    <>
      <article>
        <header className="shell pt-10 pb-6 md:pt-16">
          <h1 className="text-[16px]">{project.title}</h1>
          <ul className="mt-5 text-[13px]">
            {meta.map((line) => {
              return <li key={line}>{line}</li>;
            })}
          </ul>
        </header>

        <div className="shell">
          <div className="relative aspect-[4/5] overflow-hidden bg-line sm:aspect-[16/10]">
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

        <section className="shell grid gap-6 py-14 md:grid-cols-[1fr_2fr] md:py-20">
          <h2 className="text-[12px] text-mute">About the project</h2>
          <div className="max-w-[60ch] space-y-5 text-[14px] leading-relaxed" data-reveal>
            {project.draft && <p className="text-[12px] text-accent">Content in progress</p>}
            {project.body.map((paragraph) => {
              return <p key={paragraph.slice(0, 32)}>{paragraph}</p>;
            })}
            <p className="text-[12px] text-mute">Scope: {project.scope}</p>
          </div>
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
          image: `${site.url}${hero.src}`,
        }}
      />
    </>
  );
}

export default ProjectPage;
