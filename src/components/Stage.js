'use client';

import { useEffect, useRef } from 'react';
import { blend, ease, empty, scenes } from './scenes';

const MORPH = 1.1;

// Draws the compositions. All shapes and the right half of the field form one outline that is filled "evenodd": where
// two of them overlap, the colour flips back.
export default function Stage({ scene, className }) {
  const canvas = useRef(null);
  const show = useRef(null);

  useEffect(() => {
    const el = canvas.current;
    const box = el.parentElement;
    const ctx = el.getContext('2d');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let time = 0;
    let last = 0;
    let current = null;
    let from = empty;
    let since = 0;
    let drawn = empty;

    const draw = () => {
      const width = box.clientWidth;
      const height = box.clientHeight;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const W = Math.round(width * dpr);
      const H = Math.round(height * dpr);
      if (el.width !== W || el.height !== H) {
        el.width = W;
        el.height = H;
      }
      const style = getComputedStyle(box);
      const unit = Math.min(H / 2.2, W / 2.3);
      const k = still ? 1 : ease(Math.min(1, (time - since) / MORPH));
      drawn = blend(from, scenes[current](still ? 2 : time), k);

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = style.getPropertyValue('--a');
      ctx.fillRect(0, 0, W, H);
      ctx.beginPath();
      ctx.rect(W / 2, 0, W, H);
      for (const { x, y, w, h, r, a } of drawn) {
        if (w < 0.002) continue;
        ctx.setTransform(1, 0, 0, 1, W / 2 + x * unit, H / 2 + y * unit);
        ctx.rotate(a);
        ctx.roundRect(
          (-w * unit) / 2,
          (-h * unit) / 2,
          w * unit,
          h * unit,
          r.map((c) => c * w * unit),
        );
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = style.getPropertyValue('--b');
      ctx.fill('evenodd');
    };

    const tick = (now) => {
      time += Math.min((now - last) / 1000, 0.05);
      last = now;
      draw();
      frame = requestAnimationFrame(tick);
    };

    show.current = (next) => {
      if (next === current) return;
      from = drawn;
      since = time;
      current = next;
      if (still) draw();
    };
    show.current(0);

    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      if (still) return draw();
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    seen.observe(box);
    const size = still ? new ResizeObserver(draw) : null;
    size?.observe(box);

    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      size?.disconnect();
    };
  }, []);

  useEffect(() => show.current(scene), [scene]);

  return <canvas ref={canvas} className={className} aria-hidden="true" />;
}
