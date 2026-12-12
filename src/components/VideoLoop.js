'use client';

import { useEffect, useRef } from 'react';
import { withBase } from '@/lib/paths';

// muted looping clip that only plays while on screen; shows the poster with controls under reduced motion
function VideoLoop({ src, poster, label }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.controls = true;
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      src={withBase(src)}
      poster={withBase(poster)}
      aria-label={label}
      muted
      loop
      playsInline
      preload="none"
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}

export default VideoLoop;
