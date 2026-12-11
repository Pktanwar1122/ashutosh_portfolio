import Hero from '@/components/Hero';
import WorkGrid from '@/components/WorkGrid';
import ProjectIndex from '@/components/ProjectIndex';
import Clients from '@/components/Clients';
import projects from '@/content/projects';

function HomePage() {
  return (
    <>
      <Hero />
      <WorkGrid projects={projects} />
      <ProjectIndex projects={projects} />
      <Clients />
    </>
  );
}

export default HomePage;
