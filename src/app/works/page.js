import { Suspense } from 'react';
import WorksGrid from '@/components/WorksGrid';
import WorksHeader from '@/components/WorksHeader';
import WorksList from '@/components/WorksList';
import projects from '@/content/projects';
import { getCategories } from '@/lib/projects';
import { PAGE_SIZE } from '@/lib/works';

export const metadata = {
  title: 'Works',
  description: 'Selected campaigns, brand identities and social work by Ashutosh Kumar.',
  alternates: { canonical: '/works/' },
};

function WorksPage() {
  // pass only what the list needs, so the client bundle stays light
  const items = projects.map((project) => {
    return {
      slug: project.slug,
      title: project.title,
      category: project.category,
      cover: project.cover,
      coverAlt: project.coverAlt,
    };
  });

  // the filter reads ?category= from the url, so it renders on the client;
  // the fallback is the same grid without controls, so the page never flashes empty
  return (
    <Suspense
      fallback={
        <>
          <WorksHeader />
          <WorksGrid projects={items.slice(0, PAGE_SIZE)} />
        </>
      }
    >
      <WorksList projects={items} categories={getCategories()} />
    </Suspense>
  );
}

export default WorksPage;
