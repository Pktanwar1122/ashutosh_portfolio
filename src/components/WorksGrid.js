import WorkCard from './WorkCard';

export const gridClass =
  'shell mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-x-4 gap-y-10 sm:grid-cols-2 md:gap-y-12 lg:grid-cols-4';

// plain grid with no interactivity; also the server-rendered fallback for the filterable list
function WorksGrid({ projects }) {
  return (
    <ul className={`${gridClass} pb-20`}>
      {projects.map((project, i) => {
        return <WorkCard key={project.slug} project={project} priority={i < 4} />;
      })}
    </ul>
  );
}

export default WorksGrid;
