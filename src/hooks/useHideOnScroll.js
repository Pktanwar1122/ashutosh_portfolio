'use client';

import { useEffect, useState } from 'react';

// true while the user scrolls down past `offset`; false on any scroll up or near the top
function useHideOnScroll(offset = 160) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    function scrollHandler() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastY;
        // ignore tiny jitters from trackpads
        if (Math.abs(delta) > 6) {
          setHidden(delta > 0 && y > offset);
          lastY = y;
        }
        ticking = false;
      });
    }

    window.addEventListener('scroll', scrollHandler, { passive: true });
    return () => window.removeEventListener('scroll', scrollHandler);
  }, [offset]);

  return hidden;
}

export default useHideOnScroll;
