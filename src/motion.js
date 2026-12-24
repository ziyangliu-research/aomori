import { useRef } from 'react';
import { flushSync } from 'react-dom';

export const canAnimate = () => !matchMedia('(prefers-reduced-motion: reduce)').matches;
export const drawerEase = 'cubic-bezier(.32,.72,0,1)';
export const easeOut = 'cubic-bezier(.23,1,.32,1)';

// Animate between pages where the browser supports it. The update itself always runs.
export function transition(update, direction = '') {
  if (!document.startViewTransition || !canAnimate() || document.hidden) return update();
  document.documentElement.dataset.move = direction;
  const run = document.startViewTransition(() => flushSync(update));
  run.ready.catch(() => {});
}

// Horizontal swipes change the day. Vertical scrolling and the system back edge stay untouched.
export function useSwipe(onSwipe) {
  const start = useRef(null);
  return {
    onTouchStart(e) {
      const { clientX: x, clientY: y } = e.touches[0];
      start.current = e.touches.length === 1 && x > 28 && x < innerWidth - 28 && !e.target.closest('textarea,select,.leaflet-container')
        ? { x, y, at: e.timeStamp } : null;
    },
    onTouchEnd(e) {
      const from = start.current;
      start.current = null;
      if (!from) return;
      const dx = e.changedTouches[0].clientX - from.x, dy = e.changedTouches[0].clientY - from.y;
      if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.8 && e.timeStamp - from.at < 700) onSwipe(dx < 0 ? 1 : -1);
    },
    onTouchCancel() { start.current = null; },
  };
}
