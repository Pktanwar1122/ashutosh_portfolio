import Headline from '@/components/Headline';
import ProjectIndex from '@/components/ProjectIndex';
import WorkGrid from '@/components/WorkGrid';
import site from '@/content/site';
import { getGridItems, getIndexRows } from '@/lib/projects';

// headline pinned on the left while the project index scrolls on the right, then the stills grid
function HomePage() {
  return (
    <>
      <section className="shell grid gap-12 pt-10 md:grid-cols-[minmax(0,34%)_1fr] md:gap-6 md:pt-6">
        <div className="self-start md:sticky md:top-[calc(var(--spacing-header)+24px)]">
          <Headline lines={site.headlines.home} />
          <p className="appear mt-8 max-w-[380px] text-mute" style={{ '--i': 4 }}>
            {site.intro}
          </p>
        </div>
        <ProjectIndex rows={getIndexRows()} />
      </section>
      <WorkGrid items={getGridItems()} />
    </>
  );
}

export default HomePage;
