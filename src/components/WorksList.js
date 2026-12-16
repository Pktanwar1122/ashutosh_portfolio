'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// works index with a category filter; all data comes in as props from the server page
function WorksList({ projects, categories }) {
  const [category, setCategory] = useState('All');

  const visible = category === 'All' ? projects : projects.filter((p) => p.category === category);

  function categoryHandler(e) {
    setCategory(e.target.value);
  }

  return (
    <>
      {/* centred column like the reference: title left, filter right, then a 4-up grid */}
      <div className="shell mx-auto flex w-full max-w-[1200px] items-start justify-between gap-6 pt-8 pb-14 md:pb-28">
        <h1 className="title">Works</h1>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="category" className="text-[12px] text-mute normal-case">
            Category
          </label>
          <select
            id="category"
            value={category}
            onChange={categoryHandler}
            className="min-w-[9rem] rounded-md border border-line bg-bg px-2.5 py-2 text-[12px] normal-case"
          >
            {['All', ...categories].map((name) => {
              return (
                <option key={name} value={name}>
                  {name}
                </option>
              );
            })}
          </select>
        </div>
      </div>

      <ul
        className="shell mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-x-4 gap-y-10 pb-20 sm:grid-cols-2 md:gap-x-4 md:gap-y-12 lg:grid-cols-4"
        aria-live="polite"
      >
        {visible.map((project, i) => {
          return (
            <li key={project.slug}>
              <Link href={`/work/${project.slug}/`} className="group block">
                <div className="mb-3 flex justify-between gap-3 text-[13px]">
                  <span>{project.title}</span>
                  <span className="shrink-0 text-mute">{project.category}</span>
                </div>
                <div className="relative aspect-[3/4] overflow-hidden bg-line">
                  <Image
                    src={project.cover}
                    alt={project.coverAlt}
                    fill
                    priority={i < 4}
                    placeholder="blur"
                    sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-1000 ease-(--ease-out-expo) group-hover:scale-[1.03]"
                  />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default WorksList;
