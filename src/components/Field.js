'use client';

import { useEffect, useRef } from 'react';

const middle = <span className="half" aria-hidden="true" />;

// A split band. Its shapes only move while it is on screen. `line` swaps the plain dividing line for another one.
export default function Field({ as: Tag = 'div', line = middle, className = '', children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const seen = new IntersectionObserver(([entry]) => (el.dataset.live = entry.isIntersecting));
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`field ${className}`} {...rest}>
      {line}
      {children}
    </Tag>
  );
}
