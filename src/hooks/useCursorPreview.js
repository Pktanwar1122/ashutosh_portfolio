'use client';

import { useEffect, useRef, useState } from 'react';

// floating image that trails the cursor; desktop pointers only, off with reduced motion
function useCursorPreview() {
  const frameRef = useRef(null);
  const [preview, setPreview] = useState({ src: '', visible: false });

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced || !frameRef.current) return undefined;

    const frame = frameRef.current;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let raf = 0;

    // ease towards the pointer for a soft trailing feel
    function tick() {
      current.x += (target.x - current.x) * 0.16;
      current.y += (target.y - current.y) * 0.16;
      frame.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    }

    function moveHandler(e) {
      target.x = e.clientX;
      target.y = e.clientY;
    }

    window.addEventListener('pointermove', moveHandler, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', moveHandler);
    };
  }, []);

  function showHandler(src) {
    setPreview({ src, visible: true });
  }

  function hideHandler() {
    setPreview((prevPreview) => ({ ...prevPreview, visible: false }));
  }

  return { frameRef, preview, showHandler, hideHandler };
}

export default useCursorPreview;
