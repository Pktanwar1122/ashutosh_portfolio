import Image from 'next/image';
import VideoLoop from './VideoLoop';

// every tile is the same 4:5 frame; media fills it (object-cover) so rows always line up
function GalleryMedia({ item }) {
  if (item.video) {
    return <VideoLoop src={item.video} label={item.alt} />;
  }
  return (
    <Image
      src={item.image}
      alt={item.alt}
      fill
      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      placeholder="blur"
      className="object-cover"
    />
  );
}

// uniform grid: 3 columns on desktop, 2 on tablet, 1 on phones, all tiles the same size
function Gallery({ items = [], title }) {
  if (!items.length) return null;

  return (
    <section className="mt-3" aria-label={`${title} gallery`}>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const key = item.video || item.image.src;
          return (
            <li key={key} data-reveal="image">
              <div className="relative aspect-[4/5] overflow-hidden bg-line/40">
                <GalleryMedia item={item} />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default Gallery;
