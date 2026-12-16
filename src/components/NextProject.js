import Image from 'next/image';
import Link from 'next/link';

function NextProject({ project }) {
  return (
    <section className="shell pb-16">
      <Link href={`/work/${project.slug}/`} className="group block border-t border-line pt-4">
        <div className="mb-2 flex justify-between gap-4 text-[13px]">
          <span className="text-mute">Next project</span>
          <span>{project.title} →</span>
        </div>
        <div className="relative aspect-[21/9] overflow-hidden bg-line">
          <Image
            src={project.cover}
            alt={project.coverAlt}
            fill
            sizes="100vw"
            placeholder="blur"
            className="object-cover transition-transform duration-1000 ease-(--ease-out-expo) group-hover:scale-[1.02]"
          />
        </div>
      </Link>
    </section>
  );
}

export default NextProject;
