import Link from 'next/link';
import RollingText from './RollingText';

// big link to the next case study at the end of a project page
function NextProject({ project, code }) {
  return (
    <section className="shell mt-24">
      <Link
        href={`/work/${project.slug}/`}
        className="row flex items-end justify-between gap-6 border-t border-dashed border-line py-8"
      >
        <span>
          <span className="block text-[13px] text-mute">Next project</span>
          <span className="mt-2 block text-[clamp(28px,4vw,48px)] leading-none tracking-[-0.04em]">
            <RollingText>{project.title}</RollingText>
          </span>
        </span>
        <span className="text-[13px]">{code}</span>
      </Link>
    </section>
  );
}

export default NextProject;
