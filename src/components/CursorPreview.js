'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { withBase } from '@/lib/paths';

// one preview layer; videos only play while their row is hovered
function PreviewLayer({ preview, active }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (active) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [active]);

  return (
    <div
      className={`absolute inset-0 transition-opacity duration-300 ${active ? 'opacity-100' : 'opacity-0'}`}
    >
      {preview.text && (
        <div className="flex h-full w-full flex-col justify-between bg-fg p-4 text-bg">
          <span className="label text-accent">Client</span>
          <span className="font-serif text-[34px] leading-none italic">{preview.text}</span>
        </div>
      )}
      {preview.video && (
        <video
          ref={videoRef}
          poster={withBase(`${preview.video}.webp`)}
          muted
          loop
          playsInline
          preload="none"
          className="h-full w-full object-cover"
        >
          <source src={withBase(`${preview.video}.webm`)} type="video/webm" />
          <source src={withBase(`${preview.video}.mp4`)} type="video/mp4" />
        </video>
      )}
      {preview.image && (
        <Image src={preview.image} alt="" fill sizes="220px" className="object-cover" />
      )}
    </div>
  );
}

// fixed card that trails the cursor; every row's media is stacked inside so switching rows cross-fades.
// decorative only: the row link already names the project
function CursorPreview({ rows, activeKey, previewRef }) {
  const visible = activeKey !== null;

  return (
    <div
      ref={previewRef}
      className="pointer-events-none fixed top-0 left-0 z-50 hidden md:block"
      aria-hidden="true"
    >
      {/* sit to the right of the pointer, vertically centred on it */}
      <div
        className={`relative aspect-[4/5] w-[220px] translate-x-6 -translate-y-1/2 -rotate-2 overflow-hidden rounded-sm bg-line shadow-[0_20px_40px_-20px_rgb(23_21_18/0.5)] transition-[opacity,scale] duration-500 ease-(--ease-out-expo) ${
          visible ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
        }`}
      >
        {rows.map((row) => {
          return (
            <PreviewLayer key={row.key} preview={row.preview} active={row.key === activeKey} />
          );
        })}
      </div>
    </div>
  );
}

export default CursorPreview;
