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
      <div className="shell flex items-end justify-between gap-6 pt-10 pb-12 md:pt-16">
        <h1 className="title">Works</h1>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="category" className="text-[12px] text-mute normal-case">
            Category
          </label>
          <select
            id="category"
            value={category}
            onChange={categoryHandler}
            className="min-w-[9rem] rounded-md border border-line bg-bg px-2.5 py-2 text-[12px] uppercase"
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

      <ul className="shell flex flex-col gap-14 pb-16 md:gap-20" aria-live="polite">
        {visible.map((project, i) => {
          return (
            <li key={project.slug}>
              <Link href={`/work/${project.slug}/`} className="group block">
                <div className="mb-2 flex justify-between gap-4 text-[13px]">
                  <span>{project.title}</span>
                  <span>{project.category}</span>
                </div>
                <div className="relative aspect-[4/5] overflow-hidden bg-line sm:aspect-[16/10]">
                  <Image
                    src={project.cover}
                    alt={project.coverAlt}
                    fill
                    priority={i === 0}
                    placeholder="blur"
                    sizes="100vw"
                    className="object-cover transition-transform duration-1000 ease-(--ease-out-expo) group-hover:scale-[1.02]"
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
