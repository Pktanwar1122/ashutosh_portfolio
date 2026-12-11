/** Keeps every [data-local-time] element showing the current time in its data-tz zone. */
export function initLocalTime(): () => void {
  const els = document.querySelectorAll<HTMLElement>('[data-local-time]');
  const update = () => {
    els.forEach((el) => {
      el.textContent = new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: el.dataset.tz,
      }).format(new Date());
    });
  };
  update();
  const timer = window.setInterval(update, 15_000);
  return () => window.clearInterval(timer);
}
