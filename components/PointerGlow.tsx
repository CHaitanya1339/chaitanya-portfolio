'use client';

import { useEffect } from 'react';

export default function PointerGlow() {
  useEffect(() => {
    const media = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)'
    );
    const style = document.body.style;
    let frame = 0;
    let lastTime = 0;
    let resting = true;
    let targetX = 0, targetY = 0;
    let leadX = 0, leadY = 0;
    let x = 0, y = 0;

    function tick(time: number) {
      // Two short, time-based easing stages soften starts and reversals without bouncing.
      const elapsed = Math.max(0, Math.min(time - lastTime, 50));
      const blend = 1 - Math.exp(-elapsed / 42);
      lastTime = time;
      leadX += (targetX - leadX) * blend;
      leadY += (targetY - leadY) * blend;
      x += (leadX - x) * blend;
      y += (leadY - y) * blend;

      if (Math.hypot(targetX - x, targetY - y) < 0.1 &&
          Math.hypot(targetX - leadX, targetY - leadY) < 0.1) {
        frame = 0;
        x = leadX = targetX;
        y = leadY = targetY;
        if (resting) {
          style.removeProperty('--glow-position');
          return;
        }
      } else {
        frame = requestAnimationFrame(tick);
      }
      style.setProperty('--glow-position', `${x}px, ${y}px`);
    }

    function follow(nextX: number, nextY: number) {
      targetX = nextX;
      targetY = nextY;
      if (frame) return;
      lastTime = performance.now();
      frame = requestAnimationFrame(tick);
    }

    function move(event: PointerEvent) {
      if (event.pointerType === 'touch') return;
      if (resting && !frame) {
        x = leadX = window.innerWidth * 0.55;
        y = leadY = 0;
      }
      resting = false;
      follow(event.clientX, event.clientY);
    }

    function reset() {
      if (resting) return;
      resting = true;
      follow(window.innerWidth * 0.55, 0);
    }

    function stop() {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', reset);
      window.removeEventListener('blur', reset);
      cancelAnimationFrame(frame);
      frame = 0;
      resting = true;
      style.removeProperty('--glow-position');
    }

    function sync() {
      if (!media.matches) return stop();
      window.addEventListener('pointermove', move, { passive: true });
      document.addEventListener('pointerleave', reset);
      window.addEventListener('blur', reset);
    }

    sync();
    media.addEventListener('change', sync);
    return () => {
      media.removeEventListener('change', sync);
      stop();
    };
  }, []);

  return null;
}
