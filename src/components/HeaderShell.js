'use client';

import useHideOnScroll from '@/hooks/useHideOnScroll';

// sticky wrapper: slides away while scrolling down, returns on scroll up
function HeaderShell({ children }) {
  const hidden = useHideOnScroll();

  return (
    <header
      className={`sticky top-0 z-40 bg-paper/90 backdrop-blur-md transition-transform duration-500 ease-(--ease-out-expo) ${
        hidden ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      {children}
    </header>
  );
}

export default HeaderShell;
