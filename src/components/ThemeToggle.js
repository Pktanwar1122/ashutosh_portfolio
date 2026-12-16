'use client';

import { useSyncExternalStore } from 'react';

const STORAGE_KEY = 'theme';

// the theme lives on <html data-theme>; this keeps react in sync with it
function subscribe(callback) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}

function getTheme() {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

// small pill switch: dark (default) <-> light, remembered per browser
function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => 'dark');
  const isLight = theme === 'light';

  function toggleHandler() {
    // read the live value so rapid clicks never act on a stale render
    const nextTheme = getTheme() === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = nextTheme;
    try {
      localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      // storage can be blocked (private mode); the toggle still works for this visit
    }
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isLight}
      aria-label="Light mode"
      onClick={toggleHandler}
      className="relative h-[18px] w-[34px] shrink-0 rounded-full bg-line"
    >
      <span
        className={`absolute top-[2px] left-[2px] flex size-[14px] items-center justify-center rounded-full bg-fg text-bg transition-transform duration-300 ease-(--ease-out-expo) ${
          isLight ? 'translate-x-[16px]' : 'translate-x-0'
        }`}
      >
        {/* moon in dark mode, sun in light mode */}
        <svg viewBox="0 0 12 12" className="size-[9px]" fill="currentColor" aria-hidden="true">
          {isLight ? (
            <circle cx="6" cy="6" r="2.5" />
          ) : (
            <path d="M8.5 7.9A4 4 0 0 1 4.1 3.5a4 4 0 1 0 4.4 4.4Z" />
          )}
        </svg>
      </span>
    </button>
  );
}

// runs before paint (inlined in <head>) so a saved light theme never flashes dark first
export const themeScript = `try{var t=localStorage.getItem('${STORAGE_KEY}');if(t==='light')document.documentElement.dataset.theme='light'}catch(e){}`;

export default ThemeToggle;
