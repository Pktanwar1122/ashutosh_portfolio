/**
 * Floating image that follows the cursor over [data-preview] rows.
 * Desktop pointers only; does nothing on touch devices or with reduced motion.
 */
export function initCursorPreview(): () => void {
  const frame = document.querySelector<HTMLElement>('[data-preview-frame]');
  const rows = document.querySelectorAll<HTMLElement>('[data-preview]');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!frame || !rows.length || !finePointer || reduced) return () => {};

  const img = frame.querySelector('img')!;
  let x = 0;
  let y = 0;
  let cx = 0;
  let cy = 0;
  let raf = 0;

  const tick = () => {
    // ease towards the pointer for a soft trailing feel
    cx += (x - cx) * 0.16;
    cy += (y - cy) * 0.16;
    frame.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
    raf = requestAnimationFrame(tick);
  };

  const onMove = (e: PointerEvent) => {
    x = e.clientX;
    y = e.clientY;
  };

  rows.forEach((row) => {
    row.addEventListener('pointerenter', () => {
      img.src = row.dataset.preview!;
      frame.dataset.visible = 'true';
    });
    row.addEventListener('pointerleave', () => {
      frame.dataset.visible = 'false';
    });
  });

  window.addEventListener('pointermove', onMove, { passive: true });
  raf = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('pointermove', onMove);
  };
}
