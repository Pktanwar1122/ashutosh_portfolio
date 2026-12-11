import Image from 'next/image';
import Link from 'next/link';

function NextProject({ project }) {
  return (
    <section className="shell pb-24">
      <Link href={`/work/${project.slug}/`} className="group relative block pt-4">
        <span className="absolute inset-x-0 top-0 h-px origin-left bg-line" data-reveal="line" />
        <p className="label">(Next project)</p>
        <div className="mt-8 flex items-end justify-between gap-6">
          <h2 className="text-[clamp(40px,7vw,120px)] leading-[0.9] tracking-[-0.055em] text-balance">
            {project.title}
          </h2>
          <span
            aria-hidden="true"
            className="text-[clamp(32px,4vw,64px)] leading-none transition-transform duration-700 ease-(--ease-out-expo) group-hover:translate-x-2 group-hover:-translate-y-2"
          >
            ↗
          </span>
        </div>
        <div className="relative mt-10 aspect-[21/9] overflow-hidden bg-line" data-reveal="image">
          <Image
            src={project.cover}
            alt={project.coverAlt}
            fill
            sizes="100vw"
            placeholder="blur"
            className="object-cover transition-transform duration-[1.6s] ease-(--ease-out-expo) group-hover:scale-[1.04]"
          />
        </div>
      </Link>
    </section>
  );
}

export default NextProject;
