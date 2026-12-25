'use client';

import { useEffect, useRef, useState } from 'react';

const DURATION = 2200;

// Counts up from zero the first time it is seen.
export default function Count({ value }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          setShown(0);
          return;
        }
        seen.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const k = Math.min(Math.max((now - start) / DURATION, 0), 1);
          setShown(Math.round(value * (1 - (1 - k) ** 4)));
          if (k < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    seen.observe(ref.current);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <>
      <span className="unseen">{value}</span>
      <span ref={ref} aria-hidden="true">
        {shown}
      </span>
    </>
  );
}
