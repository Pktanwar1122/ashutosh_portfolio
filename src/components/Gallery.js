import Image from 'next/image';
import { formatIndex } from '@/lib/projects';
import VideoLoop from './VideoLoop';

// column placement + default ratio per layout; an item's own `ratio` wins
const layouts = {
  full: { cell: 'col-span-12', ratio: 'aspect-[16/9]', sizes: '100vw' },
  half: {
    cell: 'col-span-12 md:col-span-6',
    ratio: 'aspect-[4/5]',
    sizes: '(min-width: 768px) 50vw, 100vw',
  },
  third: {
    cell: 'col-span-6 md:col-span-4',
    ratio: 'aspect-[4/5]',
    sizes: '(min-width: 768px) 33vw, 50vw',
  },
  inset: {
    cell: 'col-span-12 md:col-span-9 md:col-start-4',
    ratio: 'aspect-[16/10]',
    sizes: '(min-width: 768px) 75vw, 100vw',
  },
};

function GalleryMedia({ item, sizes }) {
  if (item.video) {
    return <VideoLoop src={item.video} label={item.alt} />;
  }
  return (
    <Image
      src={item.image}
      alt={item.alt}
      fill
      sizes={sizes}
      placeholder="blur"
      className="object-cover"
    />
  );
}

function Gallery({ items = [], title }) {
  if (!items.length) return null;

  // number only the captioned items: (01) race day, (02) on ground…
  let captionCount = 0;

  return (
    <section className="shell pb-20" aria-label={`${title} gallery`}>
      <div className="grid grid-cols-12 gap-x-2 gap-y-2 md:gap-x-3 md:gap-y-3">
        {items.map((item) => {
          const layout = layouts[item.layout || 'full'];
          const captionIndex = item.caption ? formatIndex(++captionCount) : null;
          const key = item.video || item.image.src;
          return (
            <figure key={key} className={layout.cell}>
              {item.caption && (
                <figcaption className="mt-8 mb-2 flex gap-3 text-[12px]" data-reveal>
                  <span className="text-mute tabular-nums">({captionIndex})</span>
                  <span>{item.caption}</span>
                </figcaption>
              )}
              <div
                className={`relative overflow-hidden bg-line ${item.ratio || layout.ratio}`}
                data-reveal="image"
              >
                <GalleryMedia item={item} sizes={layout.sizes} />
              </div>
            </figure>
          );
        })}
      </div>
    </section>
  );
}

export default Gallery;
