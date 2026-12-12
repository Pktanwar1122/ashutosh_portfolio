import Hero from '@/components/Hero';
import WorkGrid from '@/components/WorkGrid';
import ProjectIndex from '@/components/ProjectIndex';
import Clients from '@/components/Clients';
import projects from '@/content/projects';
import { SHOW_INDEX_FROM } from '@/lib/projects';

function HomePage() {
  return (
    <>
      <Hero />
      <WorkGrid projects={projects} />
      {projects.length >= SHOW_INDEX_FROM && <ProjectIndex projects={projects} />}
      <Clients />
    </>
  );
}

export default HomePage;
