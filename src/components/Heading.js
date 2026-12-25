'use client';

import { Fragment, useEffect, useRef } from 'react';
import s from './Heading.module.css';

// A heading cut in two along the middle line. The halves come from opposite directions and meet in register.
export default function Heading({ as: Tag = 'h2', lines, id, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (el.getBoundingClientRect().top < innerHeight * 0.8) return;
    el.dataset.met = 'false';
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.met = 'true';
        seen.disconnect();
      },
      { rootMargin: '0px 0px -22% 0px' },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  return (
    <Tag ref={ref} id={id} className={`${s.cut} ${className}`} data-text={lines.join('\n')}>
      <span>
        {lines.map((line, i) => (
          <Fragment key={line}>
            {i > 0 && (
              <>
                {' '}
                <br />
              </>
            )}
            {line}
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}
