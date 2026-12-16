import WorksList from '@/components/WorksList';
import projects from '@/content/projects';
import { getCategories } from '@/lib/projects';

export const metadata = {
  title: 'Works',
  description: 'Selected campaigns, brand identities and social work by Ashutosh Kumar.',
  alternates: { canonical: '/works/' },
};

function WorksPage() {
  // pass only what the client list needs, so the page stays light
  const items = projects.map((project) => {
    return {
      slug: project.slug,
      title: project.title,
      category: project.category,
      cover: project.cover,
      coverAlt: project.coverAlt,
    };
  });

  return <WorksList projects={items} categories={getCategories()} />;
}

export default WorksPage;
