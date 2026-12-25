'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Holds back whatever is marked data-reveal while it is still below the screen, and lets it appear as it comes up. How it
// appears is up to the styles: [data-reveal='waiting'] is before, [data-reveal='shown'] is after. Without JavaScript, or
// for people who prefer less motion, everything is simply there.
export default function Motion() {
  const path = usePathname();

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const seen = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, intersectionRatio, target } of entries) {
          if (!isIntersecting || intersectionRatio < (target.dataset.share ?? 0)) continue;
          target.dataset.reveal = 'shown';
          seen.unobserve(target);
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: [0, 0.6] },
    );
    const below = [...document.querySelectorAll('[data-reveal]')].filter(
      (el) => el.getBoundingClientRect().top > innerHeight,
    );
    for (const el of below) {
      el.dataset.reveal = 'waiting';
      seen.observe(el);
    }
    return () => seen.disconnect();
  }, [path]);

  // Once written, text goes back to being ordinary text.
  useEffect(() => {
    const dry = ({ animationName, target }) => animationName === 'ink' && target.classList.remove('ink');
    addEventListener('animationend', dry);
    return () => removeEventListener('animationend', dry);
  }, []);

  return null;
}
