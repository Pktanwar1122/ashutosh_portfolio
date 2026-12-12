'use client';

import { useEffect, useRef } from 'react';
import { withBase } from '@/lib/paths';

// muted looping clip that only plays while on screen; shows the poster with controls under reduced motion.
// `src` is the path without extension: webm first (smaller), mp4 as a fallback for older safari
function VideoLoop({ src, label }) {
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
      poster={withBase(`${src}.webp`)}
      aria-label={label}
      muted
      loop
      playsInline
      preload="none"
      className="absolute inset-0 h-full w-full object-cover"
    >
      <source src={withBase(`${src}.webm`)} type="video/webm" />
      <source src={withBase(`${src}.mp4`)} type="video/mp4" />
    </video>
  );
}

export default VideoLoop;
