import { formatIndex } from '@/lib/projects';
import Gallery from './Gallery';
import Stats from './Stats';

// one numbered write-up block: "01 — Overview" on the left, narrow text on the right,
// then its results and its own media underneath
function ProjectSection({ section, index, projectTitle }) {
  const number = formatIndex(index + 1);

  return (
    <section className="mt-24" aria-labelledby={`section-${number}`}>
      <div className="grid gap-6 border-t border-dashed border-line pt-6 lg:grid-cols-[1fr_2fr]">
        <h2 id={`section-${number}`} className="font-semibold" data-reveal>
          <span className="mr-3 text-mute tabular-nums">{number}</span>
          {section.title}
        </h2>
        <div className="max-w-[620px] space-y-4 text-[16px] leading-relaxed" data-reveal>
          {section.body.map((paragraph) => {
            return <p key={paragraph.slice(0, 40)}>{paragraph}</p>;
          })}
        </div>
      </div>

      {section.stats && <Stats items={section.stats} />}

      {section.media?.length > 0 && (
        <div className="mt-10">
          <Gallery items={section.media} title={`${projectTitle} — ${section.title}`} />
        </div>
      )}
    </section>
  );
}

export default ProjectSection;
