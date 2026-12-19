'use client';

import { useEffect, useRef, useState } from 'react';

// how far the card closes the gap to the cursor each frame (lower = floatier)
const FOLLOW = 0.16;

// only on a real mouse, and never under reduced motion
function canPreview() {
  return (
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * a card that trails the cursor while it is over a list.
 * spread `listHandlers` on the list, call `rowEnterHandler(key, event)` from each row,
 * and attach `previewRef` to the fixed card. `activeKey` is the row being hovered, or null.
 */
function useCursorPreview() {
  const previewRef = useRef(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const frame = useRef(0);
  const [activeKey, setActiveKey] = useState(null);

  // stop the loop if the list unmounts mid-hover
  useEffect(() => {
    return () => cancelAnimationFrame(frame.current);
  }, []);

  function moveCard() {
    const { x, y } = current.current;
    if (previewRef.current) {
      previewRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    }
  }

  // ease the card towards the cursor every frame while a row is hovered
  function step() {
    current.current.x += (target.current.x - current.current.x) * FOLLOW;
    current.current.y += (target.current.y - current.current.y) * FOLLOW;
    moveCard();
    frame.current = requestAnimationFrame(step);
  }

  function rowEnterHandler(key, event) {
    if (!canPreview()) return;
    target.current = { x: event.clientX, y: event.clientY };
    // first row entered: start right at the cursor instead of flying in from the corner
    if (activeKey === null) {
      current.current = { ...target.current };
      moveCard();
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(step);
    }
    setActiveKey(key);
  }

  function pointerMoveHandler(event) {
    target.current = { x: event.clientX, y: event.clientY };
  }

  function pointerLeaveHandler() {
    cancelAnimationFrame(frame.current);
    setActiveKey(null);
  }

  return {
    activeKey,
    previewRef,
    rowEnterHandler,
    clearHandler: pointerLeaveHandler,
    listHandlers: { onPointerMove: pointerMoveHandler, onPointerLeave: pointerLeaveHandler },
  };
}

export default useCursorPreview;
