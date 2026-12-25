'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { office } from '@/content/site';
import one from '@/images/office-1.jpg';
import two from '@/images/office-2.jpg';
import three from '@/images/office-3.jpg';
import four from '@/images/office-4.jpg';
import five from '@/images/office-5.jpg';
import six from '@/images/office-6.jpg';
import Field from './Field';
import Heading from './Heading';
import s from './Office.module.css';

const photos = [one, two, three, four, five, six].map((src, i) => ({ src, alt: office.photos[i] }));
const focus = ['30% 50%', '46% 50%', '58% 50%', '52% 50%', '22% 50%', '74% 50%'];
const motion = { duration: 620, easing: 'cubic-bezier(0.7, 0, 0.2, 1)', fill: 'both' };

export default function Office() {
  const box = useRef(null);
  const strip = useRef(null);
  const origin = useRef('50% 50%');

  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  // The viewer opens out of the photo that was pressed, as a circle, and folds back into it.
  const open = (i, cell) => {
    const { left, top, width, height } = cell.getBoundingClientRect();
    origin.current = `${left + width / 2}px ${top + height / 2}px`;
    box.current.showModal();
    strip.current.scrollTo({ left: strip.current.clientWidth * i, behavior: 'instant' });
    if (calm()) return;
    box.current.animate(
      { clipPath: [`circle(0 at ${origin.current})`, `circle(150vmax at ${origin.current})`] },
      { ...motion, duration: 900 },
    );
  };

  const close = async () => {
    if (!calm()) {
      const fold = box.current.animate(
        { clipPath: [`circle(110vmax at ${origin.current})`, `circle(0 at ${origin.current})`] },
        motion,
      );
      await fold.finished.catch(() => {});
    }
    box.current.close();
    box.current.getAnimations().forEach((a) => a.cancel());
  };

  const go = (by) => {
    const { clientWidth, scrollLeft } = strip.current;
    const next = (Math.round(scrollLeft / clientWidth) + by + photos.length) % photos.length;
    strip.current.scrollTo({ left: next * clientWidth, behavior: calm() ? 'instant' : 'smooth' });
  };

  const key = (e) => {
    if (e.key === 'ArrowLeft') go(-1);
    else if (e.key === 'ArrowRight') go(1);
    else return;
    e.preventDefault();
  };

  return (
    <section id="office" aria-labelledby="office-title">
      <Field className={s.band}>
        <span className={`shape ${s.arch}`} aria-hidden="true" />
        <span className={`shape ${s.bowl}`} aria-hidden="true" />
        <div>
          <p className="kicker flip">{office.kicker}</p>
          <Heading id="office-title" lines={office.title} />
        </div>
      </Field>

      <Field as="ul" className={s.grid} line={null}>
        {photos.map(({ src, alt }, i) => (
          <li key={alt} style={{ '--i': i, '--focus': focus[i] }}>
            <button type="button" onClick={(e) => open(i, e.currentTarget)}>
              <Image src={src} alt={alt} placeholder="blur" sizes="(min-width: 60rem) 50vw, 75vw" />
            </button>
          </li>
        ))}
      </Field>

      <dialog
        ref={box}
        className={s.box}
        aria-labelledby="office-title"
        onKeyDown={key}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
      >
        <ul ref={strip} className={s.strip}>
          {photos.map(({ src, alt }) => (
            <li key={alt}>
              <Image src={src} alt={alt} placeholder="blur" sizes="100vw" />
            </li>
          ))}
        </ul>
        <div className={s.dial}>
          <button type="button" aria-label="Προηγούμενη φωτογραφία" onClick={() => go(-1)} />
          <button type="button" aria-label="Επόμενη φωτογραφία" onClick={() => go(1)} />
        </div>
        <button type="button" className={s.close} aria-label="Κλείσιμο" onClick={close} />
      </dialog>
    </section>
  );
}
