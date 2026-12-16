import Image from 'next/image';
import Link from 'next/link';

// one portrait card: title left, category right, 3:4 cover below
function WorkCard({ project, priority = false }) {
  return (
    <li className="page-in">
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
            priority={priority}
            placeholder="blur"
            sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-1000 ease-(--ease-out-expo) group-hover:scale-[1.03]"
          />
        </div>
      </Link>
    </li>
  );
}

export default WorkCard;
