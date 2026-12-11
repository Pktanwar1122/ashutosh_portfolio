/** Adds `.is-in` to [data-reveal] elements as they enter the viewport. */
export function initReveal(): void {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        entry.target.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp);
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  items.forEach((el) => observer.observe(el));
}

/** Counts a value like "23K" or "150%" up from zero, keeping its prefix and suffix. */
function countUp(el: HTMLElement): void {
  const match = el.dataset.count?.match(/^(\D*)([\d.]+)(.*)$/);
  if (!match || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const [, prefix = '', num = '0', suffix = ''] = match;
  const target = parseFloat(num);
  const decimals = num.includes('.') ? num.split('.')[1]!.length : 0;
  const duration = 1600;
  const start = performance.now();
  const step = (now: number) => {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 4);
    el.textContent = `${prefix}${(target * eased).toFixed(decimals)}${suffix}`;
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
