'use client';

import { useEffect } from 'react';

// counts a value like "23K" up from zero, keeping prefix and suffix
function countUp(el) {
  const match = (el.dataset.count || '').match(/^(\D*)([\d.]+)(.*)$/);
  if (!match) return;
  const [, prefix, num, suffix] = match;
  const target = parseFloat(num);
  const decimals = num.includes('.') ? num.split('.')[1].length : 0;
  const start = performance.now();

  function step(now) {
    const t = Math.min((now - start) / 1600, 1);
    const eased = 1 - Math.pow(1 - t, 4);
    el.textContent = `${prefix}${(target * eased).toFixed(decimals)}${suffix}`;
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// adds .is-in to [data-reveal] elements as they scroll into view; re-runs when `key` changes
function useReveal(key) {
  useEffect(() => {
    // flag js only after hydration: if scripts fail to load, content simply stays visible
    document.documentElement.classList.add('js');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = document.querySelectorAll('[data-reveal]:not(.is-in)');

    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-in'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          if (!reduced) entry.target.querySelectorAll('[data-count]').forEach(countUp);
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [key]);
}

export default useReveal;
