'use client';

import { useEffect, useRef } from 'react';

// The dividing line of the hero. It is on a spring: scrolling or moving the pointer pushes it off centre, and it always
// comes back to rest exactly in the middle. (The opening swing is plain CSS, see Hero.module.css.)
export default function Sway({ className }) {
  const ref = useRef(null);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    let x = 0;
    let speed = 0;
    let pull = 0;
    let last = 0;
    let frame = 0;
    let top = scrollY;

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000 || 0.016, 0.032);
      last = now;
      speed += ((pull - x) * 42 - speed * 3.4) * dt;
      x += speed * dt;
      el.style.translate = `${x.toFixed(2)}px`;
      frame = Math.abs(speed) + Math.abs(pull - x) > 0.4 ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const scroll = () => {
      const moved = scrollY - top;
      top = scrollY;
      if (scrollY > innerHeight) return;
      const limit = innerWidth * 0.9;
      speed = Math.max(-limit, Math.min(limit, speed + moved * 5));
      wake();
    };
    const point = (e) => {
      if (e.pointerType !== 'mouse') return;
      pull = (e.clientX / innerWidth - 0.5) * innerWidth * 0.12;
      wake();
    };
    const leave = () => {
      pull = 0;
      wake();
    };

    addEventListener('scroll', scroll, { passive: true });
    addEventListener('pointermove', point, { passive: true });
    document.documentElement.addEventListener('mouseleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', scroll);
      removeEventListener('pointermove', point);
      document.documentElement.removeEventListener('mouseleave', leave);
    };
  }, []);

  return <span ref={ref} className={`half ${className}`} aria-hidden="true" />;
}
