import Image from 'next/image';
import { notFound } from 'next/navigation';
import Gallery from '@/components/Gallery';
import JsonLd from '@/components/JsonLd';
import NextProject from '@/components/NextProject';
import Stats from '@/components/Stats';
import projects from '@/content/projects';
import site from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import {
  getDetail,
  getNextProject,
  getProject,
  getProjectCode,
  getShareImage,
} from '@/lib/projects';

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
  return pageMetadata({
    title: project.seoTitle,
    description: project.description,
    path: `/work/${project.slug}/`,
    image: { url: getShareImage(project), width: 1200, height: 630, alt: project.coverAlt },
    type: 'article',
  });
}

// number, title, description line, details, hero, write-up, results, gallery, next project
async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = getNextProject(slug);
  const heroRatio = project.cover.width / project.cover.height;
  const portrait = heroRatio < 1;

  return (
    <>
      <article className="shell pt-10 md:pt-6">
        <header>
          <p className="appear text-[13px] font-semibold" style={{ '--i': 0 }}>
            {getProjectCode(slug)}
          </p>
          <h1 className="headline appear mt-3 max-w-5xl" style={{ '--i': 1 }}>
            {project.title}
          </h1>
          <p className="appear mt-5 max-w-3xl font-semibold" style={{ '--i': 2 }}>
            {project.discipline}
          </p>

          <dl
            className="appear mt-10 grid max-w-5xl grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4"
            style={{ '--i': 3 }}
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
        </header>

        {/* the cover at its own aspect ratio, never taller than the screen.
            a portrait cover sits beside the write-up instead of leaving the row empty */}
        <div
          className={`mt-12 grid gap-10 ${portrait ? 'lg:grid-cols-[auto_1fr] lg:gap-16' : 'lg:grid-cols-[1fr_2fr]'}`}
        >
          <div
            className={`appear relative w-full overflow-hidden bg-line/40 ${portrait ? 'lg:h-[85svh] lg:w-auto' : 'lg:col-span-2'}`}
            style={{ '--i': 4, aspectRatio: heroRatio, maxWidth: `calc(85svh * ${heroRatio})` }}
          >
            <Image
              src={project.cover}
              alt={project.coverAlt}
              fill
              priority
              sizes={
                portrait ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1440px) 1400px, 100vw'
              }
              placeholder="blur"
              className="object-cover"
            />
          </div>

          <div
            className={`space-y-5 lg:max-w-[720px] ${portrait ? 'self-end' : 'mt-4 lg:col-start-2'}`}
            data-reveal
          >
            <h2 className="sr-only">About the project</h2>
            {project.intro.map((paragraph) => {
              return <p key={paragraph.slice(0, 40)}>{paragraph}</p>;
            })}
          </div>
        </div>

        {project.stats && <Stats items={project.stats} />}

        <Gallery title={project.title} rows={project.gallery} />
      </article>

      <NextProject project={next} code={getProjectCode(next.slug)} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: project.title,
          about: project.discipline,
          description: project.description,
          dateCreated: getDetail(project, 'Year'),
          creator: { '@type': 'Person', name: site.name },
          image: `${site.url}${getShareImage(project)}`,
        }}
      />
    </>
  );
}

export default ProjectPage;
