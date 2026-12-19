import Image from 'next/image';
import Headline from '@/components/Headline';
import InfoRows from '@/components/InfoRows';
import site from '@/content/site';
import projects from '@/content/projects';
import portrait from '@/assets/site/portrait.webp';
import { getProjectCode } from '@/lib/projects';

export const metadata = {
  title: 'Profile',
  description: `About ${site.name}, ${site.role} based in ${site.location}.`,
  alternates: { canonical: '/profile/' },
};

function ProfilePage() {
  const selectedWork = projects.map((project) => {
    return { label: project.title, value: getProjectCode(project.slug) };
  });
  const capabilities = site.capabilities.map((capability, i) => {
    return { label: capability, value: String(i + 1).padStart(2, '0') };
  });
  const clients = site.clients.map((client) => {
    return { label: client, value: 'Client' };
  });

  return (
    <div className="shell pt-10 md:pt-6">
      <Headline lines={site.headlines.profile} />

      <p
        className="appear mt-8 inline-flex border border-line px-3 py-2 text-[13px] font-semibold tracking-wide uppercase"
        style={{ '--i': 4 }}
      >
        {site.role} · Est. {site.established}
      </p>

      <div className="appear mt-8 w-full max-w-[420px]" style={{ '--i': 5 }}>
        <Image
          src={portrait}
          alt={`Portrait of ${site.name}`}
          priority
          placeholder="blur"
          sizes="420px"
          className="h-auto w-full"
        />
      </div>

      <div className="mt-8 max-w-3xl space-y-4">
        <h2 className="font-semibold">{site.name}</h2>
        {site.bio.map((paragraph) => {
          return (
            <p key={paragraph.slice(0, 32)} className="text-mute">
              {paragraph}
            </p>
          );
        })}
      </div>

      <div className="max-w-4xl">
        <InfoRows title="Selected work" rows={selectedWork} />
        <InfoRows title="Capabilities" rows={capabilities} />
        <InfoRows title="Clients & collaborators" rows={clients} />
      </div>
    </div>
  );
}

export default ProfilePage;
