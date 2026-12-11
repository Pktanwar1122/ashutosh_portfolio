import Image from 'next/image';
import { formatIndex } from '@/lib/projects';

const layouts = {
  full: { cell: 'col-span-12', ratio: 'aspect-[16/9]', sizes: '100vw' },
  half: {
    cell: 'col-span-12 md:col-span-6',
    ratio: 'aspect-[4/5]',
    sizes: '(min-width: 768px) 50vw, 100vw',
  },
  inset: {
    cell: 'col-span-12 md:col-span-9 md:col-start-4',
    ratio: 'aspect-[16/10]',
    sizes: '(min-width: 768px) 75vw, 100vw',
  },
};

function Gallery({ items = [], title }) {
  if (!items.length) return null;

  // number only the captioned items: (01) campaign film, (02) outdoor…
  let captionCount = 0;

  return (
    <section className="shell pb-32" aria-label={`${title} gallery`}>
      <div className="grid-12 gap-y-4 md:gap-y-6">
        {items.map((item) => {
          const layout = layouts[item.layout || 'full'];
          const captionIndex = item.caption ? formatIndex(++captionCount) : null;
          return (
            <figure
              key={item.image.src}
              className={`${layout.cell} ${item.caption ? 'mb-10' : ''}`}
            >
              <div
                className={`relative overflow-hidden bg-line ${layout.ratio}`}
                data-reveal="image"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes={layout.sizes}
                  placeholder="blur"
                  className="object-cover"
                />
                {item.isVideo && (
                  <span className="absolute bottom-5 left-5 flex size-14 items-center justify-center rounded-full bg-paper/90 text-ink backdrop-blur">
                    <svg
                      viewBox="0 0 24 24"
                      className="ml-0.5 size-4"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M7 4.5v15l12-7.5z" />
                    </svg>
                    <span className="sr-only">Video</span>
                  </span>
                )}
              </div>
              {item.caption && (
                <figcaption
                  className="label mt-3 flex gap-3"
                  data-reveal
                  style={{ '--delay': '150ms' }}
                >
                  <span className="tabular-nums">({captionIndex})</span>
                  <span className="text-ink">{item.caption}</span>
                </figcaption>
              )}
            </figure>
          );
        })}
      </div>
    </section>
  );
}

export default Gallery;
