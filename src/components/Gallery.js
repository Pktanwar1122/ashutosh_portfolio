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

// on desktop every tile is a third of the page wide. sets of 1, 2 or 4 use a narrower
// grid (1, 2 or 2x2 columns) so tiles keep that same size and no row is left half empty
function gridLayout(count) {
  if (count === 1) return 'sm:w-1/2 lg:w-1/3 lg:pr-2';
  if (count === 2 || count === 4) return 'sm:grid-cols-2 lg:w-2/3 lg:pr-1.5';
  return 'sm:grid-cols-2 lg:grid-cols-3';
}

// uniform grid: same-size 4:5 tiles; 2 columns on tablet, 1 on phones
function Gallery({ items = [], title }) {
  if (!items.length) return null;

  return (
    <section aria-label={`${title} gallery`}>
      <ul className={`grid gap-3 ${gridLayout(items.length)}`}>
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
