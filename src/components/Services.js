'use client';

import { useEffect, useRef, useState } from 'react';
import { services } from '@/content/site';
import TablePlan from './TablePlan';
import s from './Services.module.css';

export default function Services() {
  const [scene, setScene] = useState(0);
  const [seated, setSeated] = useState(null); // which tables have been reached; null until the page is live
  const items = useRef([]);
  const tables = useRef([]);

  useEffect(() => {
    // The table re-seats itself for whichever service is being read.
    const reading = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting);
        if (hit) setScene(items.current.indexOf(hit.target));
      },
      { rootMargin: '-50% 0px -49% 0px' },
    );
    items.current.forEach((el) => reading.observe(el));

    const arriving = new IntersectionObserver(
      (entries) => {
        setSeated((before) => {
          const now = new Set(before);
          entries.forEach(({ isIntersecting, target }) => isIntersecting && now.add(tables.current.indexOf(target)));
          return now;
        });
      },
      { threshold: 0.45 },
    );
    tables.current.forEach((el) => arriving.observe(el));

    return () => {
      reading.disconnect();
      arriving.disconnect();
    };
  }, []);

  return (
    <section id="services" className={s.services} aria-labelledby="services-title">
      <div className={s.text}>
        <header className={s.head}>
          <p className="kicker">{services.kicker}</p>
          <h2 id="services-title" className="heading">
            {services.title}
          </h2>
        </header>

        {services.items.map(({ title, text }, i) => (
          <article key={title} className={s.service} ref={(el) => void (items.current[i] = el)}>
            <div className={`plaster ${s.inline}`} ref={(el) => void (tables.current[i] = el)}>
              <TablePlan scene={i} seated={!seated || seated.has(i)} />
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>

      <div className={`plaster ${s.floor}`} ref={(el) => void (tables.current[services.items.length] = el)}>
        <div className={s.plan}>
          <TablePlan scene={scene} seated={!seated || seated.has(services.items.length)} />
        </div>
      </div>
    </section>
  );
}
