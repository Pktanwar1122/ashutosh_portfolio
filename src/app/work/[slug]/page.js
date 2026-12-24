import Image from 'next/image';
import { notFound } from 'next/navigation';
import Headline from '@/components/Headline';
import NextProject from '@/components/NextProject';
import ProjectSection from '@/components/ProjectSection';
import JsonLd from '@/components/JsonLd';
import projects from '@/content/projects';
import site from '@/content/site';
import { getDetail, getNextProject, getProject, getProjectCode } from '@/lib/projects';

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

  return (
    <>
      <article className="shell pt-10 md:pt-6">
        <Headline lines={[`${getProjectCode(slug)}-${project.title}`]} className="max-w-5xl" />
        <p className="appear mt-6 max-w-3xl font-semibold" style={{ '--i': 1 }}>
          {project.discipline}
        </p>

        <dl
          className="appear mt-10 grid max-w-5xl grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4"
          style={{ '--i': 2 }}
        >
          {project.details.map((detail) => {
            return (
              <div key={detail.label} className={detail.label === 'Scope' ? 'col-span-2' : ''}>
                <dt className="text-mute">{detail.label}</dt>
                <dd className="mt-1">{detail.value}</dd>
              </div>
            );
          })}
        </dl>

        {/* the brand's cover; portrait covers set heroRatio instead of the wide crop */}
        <div
          className={`appear relative mt-12 overflow-hidden bg-line/40 ${
            project.heroRatio ?? 'aspect-[4/5] sm:aspect-[16/9]'
          }`}
          style={{ '--i': 3 }}
        >
          <Image
            src={hero}
            alt={heroAlt}
            fill
            priority
            sizes={project.heroRatio ? '480px' : '100vw'}
            placeholder="blur"
            className="object-cover"
          />
        </div>

        {project.sections.map((section, i) => {
          return (
            <ProjectSection
              key={section.title}
              section={section}
              index={i}
              projectTitle={project.title}
            />
          );
        })}
      </article>

      <NextProject project={next} code={getProjectCode(next.slug)} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: project.title,
          about: project.discipline,
          dateCreated: getDetail(project, 'Year'),
          creator: { '@type': 'Person', name: site.name },
          image: `${site.url}${hero.src}`,
        }}
      />
    </>
  );
}

export default ProjectPage;
