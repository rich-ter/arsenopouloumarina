'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { office } from '@/content/site';
import one from '@/images/office-1.jpg';
import two from '@/images/office-2.jpg';
import three from '@/images/office-3.jpg';
import four from '@/images/office-4.jpg';
import five from '@/images/office-5.jpg';
import six from '@/images/office-6.jpg';
import Icon from './Icon';
import s from './Office.module.css';

const photos = [one, two, three, four, five, six].map((src, i) => ({ src, alt: office.photos[i] }));

export default function Office() {
  const box = useRef(null);
  const strip = useRef(null);
  const [at, setAt] = useState(0);

  const show = (i, behavior) => strip.current.scrollTo({ left: strip.current.clientWidth * i, behavior });

  const open = (i) => {
    setAt(i);
    box.current.showModal();
    show(i, 'instant');
  };

  const go = (by) => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    show((at + by + photos.length) % photos.length, calm ? 'instant' : 'smooth');
  };

  const key = (e) => {
    if (e.key === 'ArrowLeft') go(-1);
    else if (e.key === 'ArrowRight') go(1);
    else return;
    e.preventDefault();
  };

  const scrolled = (e) => setAt(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth));

  return (
    <section id="office" className={s.office} aria-labelledby="office-title">
      <p className="kicker">{office.kicker}</p>
      <h2 id="office-title">{office.title}</h2>

      <ul className={s.grid}>
        {photos.map(({ src, alt }, i) => (
          <li key={alt}>
            <button type="button" onClick={() => open(i)}>
              <Image src={src} alt={alt} placeholder="blur" sizes="(min-width: 64rem) 32vw, 84vw" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={box}
        className={s.box}
        aria-labelledby="office-title"
        onKeyDown={key}
        onClick={(e) => e.target.closest('img, button') || box.current.close()}
      >
        <ul ref={strip} className={s.strip} onScroll={scrolled}>
          {photos.map(({ src, alt }) => (
            <li key={alt}>
              <Image src={src} alt={alt} placeholder="blur" sizes="100vw" />
            </li>
          ))}
        </ul>
        <div className={s.controls}>
          <button type="button" aria-label="Προηγούμενη φωτογραφία" onClick={() => go(-1)}>
            <Icon name="previous" size={28} />
          </button>
          <p aria-live="polite">
            {at + 1} / {photos.length}
          </p>
          <button type="button" aria-label="Επόμενη φωτογραφία" onClick={() => go(1)}>
            <Icon name="next" size={28} />
          </button>
        </div>
        <button type="button" className={s.close} aria-label="Κλείσιμο" onClick={() => box.current.close()}>
          <Icon name="close" size={28} />
        </button>
      </dialog>
    </section>
  );
}
