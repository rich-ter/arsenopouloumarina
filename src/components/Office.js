'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { office } from '@/content/site';
import library from '@/images/office-1.jpg';
import meeting from '@/images/office-2.jpg';
import reception from '@/images/office-3.jpg';
import desk from '@/images/office-4.jpg';
import shelves from '@/images/office-5.jpg';
import waiting from '@/images/office-6.jpg';
import { BackIcon, ForwardIcon } from './Icons';
import s from './Office.module.css';

// The photos are ordered as a walk through the rooms. `next` says how you get from this photo to the following one:
// through a doorway, by turning around in the same room, or by stepping back out.
// `frame` is the door opening in the photo (top-left, top-right, bottom-right, bottom-left), as fractions of its size.
const SHOTS = [
  {
    src: waiting,
    alt: 'Ο χώρος αναμονής, με άνοιγμα προς το γραφείο',
    focus: 0,
    next: {
      by: 'door',
      label: 'Είσοδος στο γραφείο',
      frame: [
        [0, 0.178],
        [0.207, 0.24],
        [0.2085, 0.857],
        [0, 0.967],
      ],
    },
  },
  { src: library, alt: 'Το γραφείο με τη βιβλιοθήκη και το μεγάλο ξύλινο τραπέζι', focus: 0.42, next: { by: 'turn' } },
  { src: desk, alt: 'Το γραφείο από την άλλη πλευρά, με τον πίνακα της ροδιάς', focus: 0.72, next: { by: 'back' } },
  {
    src: reception,
    alt: 'Η υποδοχή με τις πιστοποιήσεις και η πόρτα προς την αίθουσα συναντήσεων',
    focus: 1,
    next: {
      by: 'door',
      label: 'Είσοδος στην αίθουσα συναντήσεων',
      frame: [
        [0.7265, 0.115],
        [0.927, 0.042],
        [0.908, 0.924],
        [0.717, 0.822],
      ],
    },
  },
  { src: meeting, alt: 'Η αίθουσα συναντήσεων με το τραπέζι και τις καρέκλες', focus: 0.42, next: { by: 'turn' } },
  { src: shelves, alt: 'Η αίθουσα συναντήσεων από την άλλη πλευρά', focus: 0.22, next: { by: 'back' } },
];

const WALK = 'cubic-bezier(0.62, 0.05, 0.24, 1)';

// Each move animates `near` (the earlier photo) and `far` (the later one); going back plays it in reverse.
const turn = () => ({
  time: 950,
  near: [{ transform: 'translateX(0)' }, { transform: 'translateX(-100%)' }],
  far: [{ transform: 'translateX(100%)' }, { transform: 'translateX(0)' }],
});

const back = () => ({
  time: 850,
  near: [{ opacity: 1 }, { opacity: 0 }],
  far: [{ transform: 'scale(1.14)' }, { transform: 'scale(1)' }],
});

// Walk through the door: the wall around it grows past the edges of the stage, and the next room is only ever
// visible inside the opening.
function door(stage, wall, { src, focus, next }) {
  const { clientWidth: w, clientHeight: h } = stage;
  const k = Math.max(w / src.width, h / src.height); // same arithmetic as object-fit: cover
  const [pw, ph] = [src.width * k, src.height * k];
  const corners = next.frame.map(([x, y]) => [(w - pw) * focus + pw * x, (h - ph) / 2 + ph * y]);
  const [tl, tr, br, bl] = corners;
  const [left, right] = [Math.max(tl[0], bl[0]), Math.min(tr[0], br[0])];
  const [top, bottom] = [Math.max(tl[1], tr[1]), Math.min(bl[1], br[1])];
  const [cx, cy] = [(left + right) / 2, (top + bottom) / 2];
  const zoom = 1.05 * Math.max(w / (right - left), h / (bottom - top));
  const opening = corners.map(([x, y]) => `${x}px ${y}px`);

  const photo = wall.firstElementChild;
  const view = photo.cloneNode(); // what this photo itself shows through the door; it fades into the real room
  view.loading = 'eager';
  view.decoding = 'sync';
  view.style.clipPath = `polygon(${opening.join()})`;
  photo.style.clipPath = `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${opening.join()}, ${opening[0]})`;
  wall.append(view);
  wall.style.transformOrigin = `${cx}px ${cy}px`;

  return {
    time: 1400,
    near: [
      { transform: 'translate(0px, 0px) scale(1)' },
      { transform: `translate(${w / 2 - cx}px, ${h / 2 - cy}px) scale(${zoom})` },
    ],
    far: [{ transform: `translateX(${(cx - w / 2) * 0.8}px)` }, { transform: 'translateX(0px)' }],
    view: [view, [{ opacity: 1 }, { opacity: 0, offset: 0.5 }, { opacity: 0 }]],
    clean() {
      view.remove();
      photo.style.clipPath = '';
    },
  };
}

export default function Office() {
  const [current, setCurrent] = useState(0);
  const [walking, setWalking] = useState(false);
  const stage = useRef(null);
  const slides = useRef([]);
  const press = useRef(null);

  const go = async (to) => {
    if (walking || to === current) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCurrent(to);
      return;
    }

    const last = SHOTS.length - 1;
    const forward = to === current + 1 || (current === last && to === 0);
    const reverse = to === current - 1 || (current === 0 && to === last);
    const [near, far] = reverse ? [to, current] : [current, to];
    const [nearEl, farEl] = [slides.current[near], slides.current[far]];
    const by = forward || reverse ? SHOTS[near].next.by : 'back';

    setWalking(true);
    Object.assign(nearEl.style, { visibility: 'visible', zIndex: 2 });
    Object.assign(farEl.style, { visibility: 'visible', zIndex: 1 });

    const move = by === 'door' ? door(stage.current, nearEl, SHOTS[near]) : by === 'turn' ? turn() : back();
    const timing = { duration: move.time, easing: WALK, fill: 'both', direction: reverse ? 'reverse' : 'normal' };
    const plays = [nearEl.animate(move.near, timing), farEl.animate(move.far, timing)];
    if (move.view) plays.push(move.view[0].animate(move.view[1], timing));
    await Promise.allSettled(plays.map((play) => play.finished));

    flushSync(() => {
      setCurrent(to);
      setWalking(false);
    });
    plays.forEach((play) => play.cancel());
    move.clean?.();
    [nearEl, farEl].forEach((el) => el.removeAttribute('style'));
  };

  const step = (by) => go((current + by + SHOTS.length) % SHOTS.length);
  const shot = SHOTS[current];
  const doorway = !walking && shot.next.by === 'door' ? shot.next : null;

  return (
    <section
      id="office"
      className={`plaster ${s.office}`}
      aria-labelledby="office-title"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      }}
    >
      <div className={`grid ${s.head}`}>
        <div className={s.titles}>
          <p className="kicker">{office.kicker}</p>
          <h2 id="office-title" className="heading">
            {office.title}
          </h2>
        </div>
        <div className={s.steps}>
          <button type="button" aria-label="Προηγούμενη φωτογραφία" onClick={() => step(-1)}>
            <BackIcon />
          </button>
          <button type="button" aria-label="Επόμενη φωτογραφία" onClick={() => step(1)}>
            <ForwardIcon />
          </button>
        </div>
      </div>

      <div
        ref={stage}
        className={s.stage}
        onPointerDown={(e) => (press.current = e.clientX)}
        onPointerUp={(e) => {
          const moved = e.clientX - (press.current ?? e.clientX);
          press.current = null;
          if (Math.abs(moved) > 44) step(moved < 0 ? 1 : -1);
        }}
      >
        {SHOTS.map((photo, i) => (
          <div
            key={photo.alt}
            ref={(el) => void (slides.current[i] = el)}
            className={s.slide}
            data-current={i === current}
            aria-hidden={i !== current}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              sizes="(min-width: 60rem) 100vw, 190vw"
              placeholder="blur"
              draggable={false}
              style={{ objectPosition: `${photo.focus * 100}% 50%` }}
            />
          </div>
        ))}
        {doorway && (
          <button
            key={current}
            type="button"
            className={s.door}
            aria-label={doorway.label}
            style={{
              '--ax': (doorway.frame[0][0] + doorway.frame[2][0]) / 2,
              '--ay': (doorway.frame[0][1] + doorway.frame[2][1]) / 2,
              '--focus': shot.focus,
            }}
            onClick={() => step(1)}
          >
            <ForwardIcon />
          </button>
        )}
      </div>

      <div className={`grid ${s.strip}`}>
        <ul>
          {SHOTS.map((photo, i) => (
            <li key={photo.alt}>
              <button
                type="button"
                aria-label={photo.alt}
                aria-current={i === current ? 'true' : undefined}
                onClick={() => go(i)}
              >
                <Image src={photo.src} alt="" sizes="(min-width: 60rem) 15vw, 16vw" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
