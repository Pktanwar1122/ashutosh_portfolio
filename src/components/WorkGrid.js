import Image from 'next/image';
import Link from 'next/link';
import { formatIndex } from '@/lib/projects';
import SectionHead from './SectionHead';

// editorial rhythm, repeats every 6 projects
// every image starts on column 1, 4, 7 or 10 so edges line up with text above and below
const slots = [
  { cell: 'col-span-12', ratio: 'aspect-[16/9]', sizes: '100vw' },
  {
    cell: 'col-span-12 md:col-span-6',
    ratio: 'aspect-[4/5]',
    sizes: '(min-width: 768px) 50vw, 100vw',
  },
  {
    cell: 'col-span-12 md:col-span-6 md:col-start-7 md:mt-40',
    ratio: 'aspect-[4/5]',
    sizes: '(min-width: 768px) 50vw, 100vw',
  },
  { cell: 'col-span-12', ratio: 'aspect-[21/9]', sizes: '100vw' },
  {
    cell: 'col-span-12 md:col-span-6',
    ratio: 'aspect-[4/3]',
    sizes: '(min-width: 768px) 50vw, 100vw',
  },
  {
    cell: 'col-span-12 md:col-span-3 md:col-start-10 md:mt-56',
    ratio: 'aspect-[3/4]',
    sizes: '(min-width: 768px) 25vw, 100vw',
  },
];

function WorkGrid({ projects }) {
  return (
    <section id="work" className="shell scroll-mt-20 pt-16 pb-32 md:pt-24">
      <SectionHead title="(Selected work)" aside={`${formatIndex(projects.length)} projects`} />

      <div className="grid-12 gap-y-20 md:gap-y-32">
        {projects.map((project, i) => {
          const slot = slots[i % slots.length];
          return (
            <Link
              key={project.slug}
              href={`/work/${project.slug}/`}
              className={`group block ${slot.cell}`}
            >
              <div className={`relative overflow-hidden bg-line ${slot.ratio}`} data-reveal="image">
                <Image
                  src={project.cover}
                  alt={project.coverAlt}
                  fill
                  sizes={slot.sizes}
                  priority={i === 0}
                  placeholder="blur"
                  className="object-cover transition-transform duration-[1.4s] ease-(--ease-out-expo) group-hover:scale-[1.035]"
                />
              </div>
              <div
                className="mt-4 flex items-baseline gap-4 text-[15px]"
                data-reveal
                style={{ '--delay': '120ms' }}
              >
                <span className="label w-6 shrink-0 tabular-nums">{formatIndex(i + 1)}</span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-[clamp(20px,1.7vw,26px)] leading-tight tracking-[-0.02em]">
                    <span className="link-line">{project.title}</span>
                  </h3>
                  <p className="mt-1 text-mute">{project.discipline}</p>
                </div>
                <span className="label tabular-nums">{project.year}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default WorkGrid;
