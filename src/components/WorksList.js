'use client';

import useWorksFilter from '@/hooks/useWorksFilter';
import { ALL } from '@/lib/works';
import WorkCard from './WorkCard';
import WorksHeader from './WorksHeader';
import { gridClass } from './WorksGrid';

function CategoryFilter({ value, categories, onChange }) {
  function changeHandler(e) {
    onChange(e.target.value);
  }

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor="category" className="text-[12px] text-mute normal-case">
        Category
      </label>
      <select
        id="category"
        value={value}
        onChange={changeHandler}
        className="min-w-[9rem] rounded-md border border-line bg-bg px-2.5 py-2 text-[12px] normal-case"
      >
        {[ALL, ...categories].map((name) => {
          return (
            <option key={name} value={name}>
              {name}
            </option>
          );
        })}
      </select>
    </div>
  );
}

function LoadMore({ onClick }) {
  return (
    <div className="shell mx-auto flex w-full max-w-[1200px] justify-center pt-4 pb-20">
      <button
        type="button"
        onClick={onClick}
        className="link-hover flex flex-col items-center gap-1 text-[13px]"
      >
        Load more
        <span aria-hidden="true">↓</span>
      </button>
    </div>
  );
}

// works index: category filter synced to ?category=, first 8 shown, then "load more"
function WorksList({ projects, categories }) {
  const { category, visible, total, hasMore, categoryHandler, loadMoreHandler } = useWorksFilter(
    projects,
    categories,
  );

  return (
    <>
      <WorksHeader>
        <CategoryFilter value={category} categories={categories} onChange={categoryHandler} />
      </WorksHeader>

      <p className="sr-only" role="status" aria-live="polite">
        {`Showing ${visible.length} of ${total} ${category === ALL ? 'works' : `${category} works`}`}
      </p>

      {total === 0 ? (
        <p className="shell mx-auto w-full max-w-[1200px] pb-20 text-[13px]">
          No works in this category yet.
        </p>
      ) : (
        // keyed by category so the cards fade in again on every filter change
        <ul key={category} className={`${gridClass} ${hasMore ? 'pb-10' : 'pb-20'}`}>
          {visible.map((project, i) => {
            return <WorkCard key={project.slug} project={project} priority={i < 4} />;
          })}
        </ul>
      )}

      {hasMore && <LoadMore onClick={loadMoreHandler} />}
    </>
  );
}

export default WorksList;
