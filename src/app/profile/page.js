import Image from 'next/image';
import Headline from '@/components/Headline';
import ListSection from '@/components/ListSection';
import site from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import portrait from '@/assets/site/portrait.webp';
import { formatIndex, getProjectCode } from '@/lib/projects';

export const metadata = pageMetadata({
  title: site.seo.profile.title,
  description: site.seo.profile.description,
  path: '/profile/',
});

// headline | portrait | name, designation and about; then capabilities, clients and the résumé
function ProfilePage() {
  const capabilities = site.capabilities.map((capability, i) => {
    return { name: capability, end: formatIndex(i + 1) };
  });
  const clients = site.clients.map((client) => {
    return { name: client.name, end: getProjectCode(client.slug), href: `/work/${client.slug}/` };
  });

  return (
    <div className="shell pt-10 md:pt-6 lg:pt-16">
      <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr_1.25fr] lg:gap-x-10">
        <div>
          {/* smaller than the home headline so it fits the narrower first column */}
          <Headline lines={site.headlines.profile} className="text-[clamp(40px,4.2vw,64px)]" />
        </div>

        <div className="appear w-full max-w-[500px]" style={{ '--i': 2 }}>
          <Image
            src={portrait}
            alt={`Portrait of ${site.name}`}
            priority
            placeholder="blur"
            sizes="(min-width: 1024px) 500px, 100vw"
            className="h-auto w-full grayscale transition-[filter] duration-700 ease-(--ease-out-expo) hover:grayscale-0"
          />
        </div>

        <div className="appear self-end" style={{ '--i': 3 }}>
          <h2 className="font-semibold">{site.name}</h2>
          <p>{site.designation}</p>
          <p className="text-mute">{site.location}</p>
          <div className="mt-8 space-y-4">
            {site.bio.map((paragraph) => {
              return <p key={paragraph.slice(0, 32)}>{paragraph}</p>;
            })}
          </div>
        </div>
      </div>

      <ListSection title="Capabilities" rows={capabilities} />
      <ListSection title="Clients & Collaborators" rows={clients} />

      {site.resumeUrl && (
        <div className="mt-16 grid lg:grid-cols-[1fr_0.9fr_1.25fr] lg:gap-x-10">
          <a
            href={site.resumeUrl}
            download
            className="inline-flex w-fit items-center gap-3 bg-fg px-5 py-3 text-bg transition-colors hover:bg-accent hover:text-fg lg:col-start-3"
          >
            Download Résumé ↓
          </a>
        </div>
      )}
    </div>
  );
}

export default ProfilePage;
