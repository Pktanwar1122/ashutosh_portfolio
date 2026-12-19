import Image from 'next/image';
import { notFound } from 'next/navigation';
import Gallery from '@/components/Gallery';
import Headline from '@/components/Headline';
import NextProject from '@/components/NextProject';
import JsonLd from '@/components/JsonLd';
import projects from '@/content/projects';
import site from '@/content/site';
import { getNextProject, getProject, getProjectCode } from '@/lib/projects';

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
  // role, scope and year are optional until confirmed
  const details = [
    { label: 'Client', value: project.client },
    { label: 'Role', value: project.role },
    { label: 'Scope', value: project.scope },
    { label: 'Year', value: project.year },
  ].filter((detail) => detail.value);

  return (
    <>
      <article className="shell pt-10 md:pt-6">
        <p className="label appear text-mute">
          {getProjectCode(slug)} — {project.category}
        </p>
        <Headline lines={[project.title]} className="mt-4 max-w-5xl" />

        <div className="appear mt-12 max-w-5xl space-y-4" style={{ '--i': 1 }}>
          <h2 className="font-serif text-[28px] leading-tight italic">{project.discipline}</h2>
          {project.body.map((paragraph) => {
            return (
              <p key={paragraph.slice(0, 32)} className="max-w-3xl text-[17px]">
                {paragraph}
              </p>
            );
          })}
          {project.draft && <p className="label text-mute">Write-up in progress</p>}
        </div>

        <dl
          className="appear mt-10 grid max-w-5xl grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4"
          style={{ '--i': 2 }}
        >
          {details.map((detail) => {
            return (
              <div key={detail.label}>
                <dt className="label text-mute">{detail.label}</dt>
                <dd className="mt-1">{detail.value}</dd>
              </div>
            );
          })}
        </dl>

        {project.showHero !== false && (
          <div
            className="appear relative mt-12 aspect-[4/5] overflow-hidden bg-line/40 sm:aspect-[16/9]"
            style={{ '--i': 3 }}
          >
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
        )}

        <div className={project.showHero === false ? 'mt-12' : ''}>
          <Gallery items={project.gallery} title={project.title} />
        </div>
      </article>

      <NextProject project={next} code={getProjectCode(next.slug)} />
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
