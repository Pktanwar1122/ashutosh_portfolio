import Image from 'next/image';
import Headline from '@/components/Headline';
import ListSection from '@/components/ListSection';
import site from '@/content/site';
import projects from '@/content/projects';
import portrait from '@/assets/site/portrait.webp';
import { formatIndex, getDetail, getProjectCode, getProjectNames } from '@/lib/projects';

export const metadata = {
  title: 'Profile',
  description: `About ${site.name}, ${site.role} based in ${site.location}.`,
  alternates: { canonical: '/profile/' },
};

// the case study a client belongs to, if any
function findProject(client) {
  return projects.find((project) => {
    return getProjectNames(project).some((name) => name.includes(client));
  });
}

// three columns like the reference: headline + badge | portrait | name + bio, then list sections
function ProfilePage() {
  const selectedWork = projects.map((project) => {
    return [project.title, project.discipline, getDetail(project, 'Year') ?? '—'];
  });
  const capabilities = site.capabilities.map((capability, i) => {
    return [capability, '', formatIndex(i + 1)];
  });
  const clients = site.clients.map((client) => {
    const project = findProject(client);
    return [
      client,
      project ? 'Case study' : 'Client',
      project ? getProjectCode(project.slug) : '—',
    ];
  });

  return (
    <div className="shell pt-10 md:pt-6 lg:pt-16">
      <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr_1.25fr] lg:gap-x-10">
        <div>
          {/* smaller than the home headline so it fits the narrower first column */}
          <Headline lines={site.headlines.profile} className="text-[clamp(40px,4.2vw,64px)]" />
          <p
            className="appear mt-8 inline-flex items-center gap-3 rounded-md border border-line px-4 py-2 text-[clamp(16px,1.4vw,22px)] font-semibold tracking-tight uppercase"
            style={{ '--i': 4 }}
          >
            <span className="size-3 bg-accent" aria-hidden="true" />
            {site.role}
          </p>
        </div>

        <div className="appear w-full max-w-[500px]" style={{ '--i': 2 }}>
          <Image
            src={portrait}
            alt={`Portrait of ${site.name}`}
            priority
            placeholder="blur"
            sizes="(min-width: 1024px) 500px, 100vw"
            className="h-auto w-full"
          />
        </div>

        {/* sits level with the bottom of the portrait */}
        <div className="appear space-y-4 self-end" style={{ '--i': 3 }}>
          <h2 className="font-semibold">{site.name}</h2>
          {site.bio.map((paragraph) => {
            return (
              <p key={paragraph.slice(0, 32)} className="text-mute">
                {paragraph}
              </p>
            );
          })}
        </div>
      </div>

      <ListSection title="Selected Work" rows={selectedWork} />
      <ListSection title="Capabilities" rows={capabilities} />
      <ListSection title="Clients & Collaborators" rows={clients} />
    </div>
  );
}

export default ProfilePage;
