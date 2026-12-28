'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

/**
 * full-screen view of one gallery photo. arrows step through, escape or close returns
 * focus to the photo that opened it. page scroll is locked while it is open.
 */
function Lightbox({ photos, index, onChange, onClose }) {
  const closeRef = useRef(null);
  const photo = photos[index];
  const count = photos.length;

  function prevHandler() {
    onChange((index - 1 + count) % count);
  }

  function nextHandler() {
    onChange((index + 1) % count);
  }

  // keyboard: escape closes, arrows step
  useEffect(() => {
    function keyHandler(event) {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onChange((index - 1 + count) % count);
      if (event.key === 'ArrowRight') onChange((index + 1) % count);
    }
    window.addEventListener('keydown', keyHandler);
    return () => window.removeEventListener('keydown', keyHandler);
  }, [index, count, onChange, onClose]);

  // lock scroll and move focus in; give both back on close
  useEffect(() => {
    const opener = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      if (opener instanceof HTMLElement) opener.focus();
    };
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.alt}
      className="fixed inset-0 z-[60] flex flex-col bg-bg text-[13px]"
    >
      <div className="shell flex h-header items-center justify-between">
        <span className="text-mute" aria-live="polite">
          {index + 1} / {count}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="link-hover underline underline-offset-4"
        >
          Close
        </button>
      </div>

      <div className="relative mx-4 flex-1 md:mx-6">
        <Image
          key={photo.image.src}
          src={photo.image}
          alt={photo.alt}
          fill
          sizes="100vw"
          placeholder="blur"
          className="object-contain"
        />
      </div>

      <div className="shell flex h-header items-center justify-between">
        <button
          type="button"
          onClick={prevHandler}
          className="link-hover underline underline-offset-4"
        >
          Previous
        </button>
        <p className="hidden max-w-[50%] truncate text-center text-mute sm:block">{photo.alt}</p>
        <button
          type="button"
          onClick={nextHandler}
          className="link-hover underline underline-offset-4"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Lightbox;
