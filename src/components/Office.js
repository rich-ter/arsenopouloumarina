'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import books from '@/images/grafeio-diamesolavisis-larisa-nomika-vivlia.jpg';
import meeting from '@/images/grafeio-diamesolavisis-larisa-synantiseis.jpg';
import reception from '@/images/grafeio-diamesolavisis-larisa-ypodochi.jpg';
import library from '@/images/grafeio-diamesolavisis-larisa-vivliothiki.jpg';
import shelves from '@/images/grafeio-diamesolavisis-larisa-rafia.jpg';
import waiting from '@/images/grafeio-diamesolavisis-larisa-anamoni.jpg';
import Icon from './Icon';
import s from './Office.module.css';

// `focus` is the part to keep where a photo is cut narrower, as on a phone.
const photos = [
  { src: books, focus: '100%' },
  { src: meeting, focus: '40%' },
  { src: reception, focus: '30%' },
  { src: library, focus: '40%' },
  { src: shelves, focus: '40%' },
  { src: waiting, focus: '0%' },
].map(({ src, focus }) => ({ src, style: { objectPosition: focus } }));

// One large photo at a time, with all six next to it. On a phone the large photos are a strip to swipe; on a wide screen
// they lie on top of each other and fade.
export default function Office({ office, labels }) {
  const stage = useRef(null);
  const [at, setAt] = useState(0);

  const show = (i) => {
    const { clientWidth, scrollWidth } = stage.current;
    if (scrollWidth > clientWidth) stage.current.scrollTo({ left: i * clientWidth });
    else setAt(i);
  };
  const turn = (by) => show((at + by + photos.length) % photos.length);
  const swiped = (e) => setAt(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth));

  return (
    <section id="office" className={s.office} style={{ '--at': at }} aria-labelledby="office-title">
      <p className={`kicker ${s.kicker}`}>{office.kicker}</p>
      <h2 id="office-title" className="ink" data-reveal="">
        {office.title}
      </h2>

      <div className={s.gallery}>
        <ul ref={stage} className={s.stage} onScroll={swiped}>
          {photos.map((photo, i) => (
            <li key={photo.src.src} className={i === at ? s.on : undefined}>
              <Image {...photo} alt={office.photos[i]} placeholder="blur" sizes="(min-width: 64rem) 80vw, 100vw" />
            </li>
          ))}
        </ul>

        <div className={s.controls}>
          <button type="button" aria-label={labels.previousPhoto} onClick={() => turn(-1)}>
            <Icon name="previous" />
          </button>
          <p aria-live="polite">
            {at + 1} / {photos.length}
          </p>
          <button type="button" aria-label={labels.nextPhoto} onClick={() => turn(1)}>
            <Icon name="next" />
          </button>
        </div>

        <ul className={s.thumbs}>
          {photos.map((photo, i) => (
            <li key={photo.src.src}>
              <button
                type="button"
                aria-label={`${labels.photo} ${i + 1}`}
                aria-current={i === at}
                onClick={() => show(i)}
              >
                <Image {...photo} alt="" sizes="(min-width: 64rem) 14vw, 16vw" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
