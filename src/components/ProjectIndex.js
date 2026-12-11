'use client';

import Link from 'next/link';
import useCursorPreview from '@/hooks/useCursorPreview';
import { formatIndex } from '@/lib/projects';

function ProjectIndex({ projects }) {
  const { frameRef, preview, showHandler, hideHandler } = useCursorPreview();

  return (
    <section id="index" className="shell scroll-mt-20 pb-32">
      <div className="relative mb-2">
        <span className="absolute inset-x-0 top-0 h-px origin-left bg-line" data-reveal="line" />
        <div className="grid-12 label pt-4">
          <h2 className="col-span-12 md:col-span-6">(Index)</h2>
          <p className="hidden md:col-span-3 md:block">Discipline</p>
          <p className="hidden md:col-span-2 md:block">Client</p>
          <p className="hidden text-right md:col-span-1 md:block">Year</p>
        </div>
      </div>

      <ul className="group/list">
        {projects.map((project, i) => {
          return (
            <li key={project.slug} data-reveal style={{ '--delay': `${i * 70}ms` }}>
              <Link
                href={`/work/${project.slug}/`}
                onPointerEnter={() => showHandler(project.cover.src)}
                onPointerLeave={hideHandler}
                className="group/row grid-12 items-baseline border-b border-line py-5 transition-colors duration-500 group-hover/list:text-mute hover:!text-ink md:py-6"
              >
                <span className="label col-span-2 tabular-nums md:col-span-1">
                  {formatIndex(i + 1)}
                </span>
                <span className="col-span-10 text-[clamp(24px,2.6vw,40px)] leading-none tracking-[-0.035em] transition-transform duration-500 ease-(--ease-out-expo) group-hover/row:translate-x-3 md:col-span-5">
                  {project.title}
                </span>
                <span className="hidden text-[15px] md:col-span-3 md:block">
                  {project.discipline}
                </span>
                <span className="hidden text-[15px] md:col-span-2 md:block">{project.client}</span>
                <span className="hidden text-right text-[15px] tabular-nums md:col-span-1 md:block">
                  {project.year}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      {/* cursor preview, positioned by useCursorPreview */}
      <div
        ref={frameRef}
        aria-hidden="true"
        data-visible={preview.visible}
        className="pointer-events-none fixed top-0 left-0 z-30 hidden aspect-[4/5] w-[min(22vw,320px)] overflow-hidden opacity-0 transition-[opacity,clip-path] duration-500 ease-(--ease-out-expo) [clip-path:inset(50%_0_50%_0)] data-[visible=true]:opacity-100 data-[visible=true]:[clip-path:inset(0_0_0_0)] md:block"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {preview.src && <img src={preview.src} alt="" className="h-full w-full object-cover" />}
      </div>
    </section>
  );
}

export default ProjectIndex;
