'use client';

import { useEffect, useRef, useState } from 'react';
import { withBase } from '@/lib/paths';

// only one clip plays with sound at a time: unmuting one tells the others to go quiet
const SOUND_EVENT = 'videoloop:sound';

/**
 * a gallery video: autoplays muted while on screen, pauses off screen, and has a sound toggle.
 * nothing downloads until it first plays (preload none), so a page of clips loads one at a time.
 * `src` is the path without extension. mp4 (h.264 + aac) comes first: some browsers play the
 * webm's picture but not its opus sound, so a webm-first order left those clips silent.
 */
function VideoLoop({ src, label, audio = true }) {
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);

  // play while at least a quarter is visible; under reduced motion, leave it to the native controls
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

  // go quiet when another clip turns its sound on
  useEffect(() => {
    function otherSoundHandler(event) {
      if (event.detail === src) return;
      setMuted(true);
    }
    window.addEventListener(SOUND_EVENT, otherSoundHandler);
    return () => window.removeEventListener(SOUND_EVENT, otherSoundHandler);
  }, [src]);

  // keep the element in sync with state (react doesn't update the muted attribute)
  useEffect(() => {
    if (videoRef.current) videoRef.current.muted = muted;
  }, [muted]);

  function soundHandler() {
    const video = videoRef.current;
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (!nextMuted) {
      window.dispatchEvent(new CustomEvent(SOUND_EVENT, { detail: src }));
      video.muted = false;
      video.play().catch(() => {});
    }
  }

  return (
    <>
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
        <source src={withBase(`${src}.mp4`)} type="video/mp4" />
        <source src={withBase(`${src}.webm`)} type="video/webm" />
      </video>
      {audio && (
        <button
          type="button"
          onClick={soundHandler}
          aria-pressed={!muted}
          aria-label={muted ? `Turn sound on: ${label}` : `Turn sound off: ${label}`}
          className="absolute right-3 bottom-3 bg-bg px-2 py-1 text-[12px] text-fg transition-colors hover:bg-accent motion-reduce:hidden"
        >
          {muted ? 'Sound off' : 'Sound on'}
        </button>
      )}
    </>
  );
}

export default VideoLoop;
