import Image from 'next/image';
import VideoLoop from './VideoLoop';

// vertical clips keep a fixed 9:16 frame; images use their own size, so nothing is cropped
function GalleryMedia({ item }) {
  if (item.video) {
    return (
      <div className="relative aspect-[9/16] overflow-hidden bg-line/40">
        <VideoLoop src={item.video} label={item.alt} />
      </div>
    );
  }
  return (
    <Image
      src={item.image}
      alt={item.alt}
      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      placeholder="blur"
      className="h-auto w-full bg-line/40"
    />
  );
}

// masonry grid: equal-width columns, every item at its natural shape, no gaps or orphans
function Gallery({ items = [], title }) {
  if (!items.length) return null;

  return (
    <section className="mt-3" aria-label={`${title} gallery`}>
      <div className="columns-1 gap-3 sm:columns-2 lg:columns-3">
        {items.map((item) => {
          const key = item.video || item.image.src;
          return (
            <figure key={key} className="mb-3 break-inside-avoid" data-reveal="image">
              <GalleryMedia item={item} />
              {item.caption && (
                <figcaption className="mt-2 text-[12px] text-mute">{item.caption}</figcaption>
              )}
            </figure>
          );
        })}
      </div>
    </section>
  );
}

export default Gallery;
