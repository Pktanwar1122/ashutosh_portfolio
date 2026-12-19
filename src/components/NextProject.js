import Link from 'next/link';
import RollingText from './RollingText';

// big link to the next case study at the end of a project page
function NextProject({ project, code }) {
  return (
    <section className="shell mt-24">
      <Link
        href={`/work/${project.slug}/`}
        className="group flex items-end justify-between gap-6 border-t border-line py-8"
      >
        <span>
          <span className="label block text-mute">Up next</span>
          <span className="mt-3 block font-serif text-[clamp(36px,5vw,72px)] leading-none transition-colors group-hover:text-accent">
            <RollingText>{project.title}</RollingText>
          </span>
        </span>
        <span className="label">{code} →</span>
      </Link>
    </section>
  );
}

export default NextProject;
