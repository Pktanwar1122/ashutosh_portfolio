'use client';

import { useState } from 'react';
import Image from 'next/image';
import Lightbox from './Lightbox';
import VideoLoop from './VideoLoop';

// width / height of a photo or video
function ratioOf(item) {
  if (item.video) return item.width / item.height;
  return item.image.width / item.image.height;
}

function GalleryItem({ item, ratio, share, onOpen }) {
  const style = { '--grow': ratio, aspectRatio: ratio };

  return (
    <figure
      data-reveal
      style={style}
      className="relative w-full overflow-hidden bg-line/40 sm:[flex:var(--grow)_1_0%]"
    >
      {item.video ? (
        <VideoLoop src={item.video} label={item.alt} audio={item.audio} />
      ) : (
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Enlarge: ${item.alt}`}
          className="group absolute inset-0 cursor-zoom-in"
        >
          <Image
            src={item.image}
            alt={item.alt}
            fill
            sizes={`(min-width: 640px) ${Math.ceil(share * 100)}vw, 100vw`}
            placeholder="blur"
            className="object-cover transition-transform duration-1000 ease-(--ease-out-expo) group-hover:scale-[1.02]"
          />
        </button>
      )}
    </figure>
  );
}

/**
 * project media in rows. items in a row share one height and keep their own aspect ratio,
 * so nothing is cropped; on phones every item takes the full width. photos open in a lightbox.
 */
function Gallery({ title, rows }) {
  const [openIndex, setOpenIndex] = useState(null);
  const photos = rows.flat().filter((item) => item.image);

  return (
    <section aria-label={`${title} gallery`} className="mt-16 flex flex-col gap-3">
      {rows.map((row) => {
        const ratios = row.map(ratioOf);
        const total = ratios.reduce((sum, ratio) => sum + ratio, 0);
        return (
          <div
            key={row.map((item) => item.alt).join('|')}
            className="flex flex-col gap-3 sm:flex-row"
          >
            {row.map((item, i) => {
              return (
                <GalleryItem
                  key={item.video ?? item.image.src}
                  item={item}
                  ratio={ratios[i]}
                  share={ratios[i] / total}
                  onOpen={() => setOpenIndex(photos.indexOf(item))}
                />
              );
            })}
          </div>
        );
      })}

      {openIndex !== null && (
        <Lightbox
          photos={photos}
          index={openIndex}
          onChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </section>
  );
}

export default Gallery;
