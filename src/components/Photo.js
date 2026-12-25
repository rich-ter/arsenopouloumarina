'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import s from './Photo.module.css';

// A photo that is uncovered from the top down the first time it comes into view.
export default function Photo({ className = '', focus, alt, ...image }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.dataset.shown = 'false';
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.shown = 'true';
        seen.disconnect();
      },
      { threshold: 0.18 },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  return (
    <div ref={ref} className={`${s.photo} ${className}`}>
      <Image placeholder="blur" {...image} alt={alt} style={{ objectPosition: focus }} />
    </div>
  );
}
