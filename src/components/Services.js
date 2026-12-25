'use client';

import { useEffect, useRef, useState } from 'react';
import { services } from '@/content/site';
import Heading from './Heading';
import Stage from './Stage';
import Top from './Top';
import s from './Services.module.css';

const TURN = 5200;
const FOLD = 620;

// One sentence per paragraph: the same words, easier to take in.
const sentences = (text) => text.split(/(?<=\.)\s+(?=[Α-ΩΆΈΉΊΌΎΏ])/);

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Services() {
  const [open, setOpen] = useState(null);
  const [shown, setShown] = useState(0);
  const [held, setHeld] = useState(false);
  const stage = useRef(null);
  const list = useRef(null);
  const moving = useRef(null);

  // Until something is chosen, the stage goes through the four subjects by itself.
  useEffect(() => {
    if (open !== null || held || calm()) return;
    const next = setInterval(() => setShown((i) => (i + 1) % services.items.length), TURN);
    return () => clearInterval(next);
  }, [open, held]);

  // While one text unfolds and another folds up above it, bring the given title into place: right under the stage on a
  // phone, inside the window on a wide screen.
  const keep = (button) => {
    moving.current?.abort();
    const move = (moving.current = new AbortController());
    const give = () => move.abort(); // the reader's own scrolling always wins
    addEventListener('wheel', give, { passive: true, signal: move.signal });
    addEventListener('touchmove', give, { passive: true, signal: move.signal });

    const length = calm() ? 0 : FOLD;
    let start;
    const tick = (now) => {
      if (move.signal.aborted) return;
      start ??= now;
      const k = length ? Math.min((now - start) / length, 1) : 1;
      const { width, height } = stage.current.getBoundingClientRect();
      const top = button.getBoundingClientRect().top;
      const stacked = width > innerWidth * 0.75;
      const goal = stacked ? height : Math.max(0, Math.min(top, innerHeight * 0.6));
      if (Math.abs(top - goal) > 0.5) scrollBy({ top: (top - goal) * k ** 1.5, behavior: 'instant' });
      if (k < 1) requestAnimationFrame(tick);
      else move.abort();
    };
    requestAnimationFrame(tick);
  };

  const choose = (i, button) => {
    const next = open === i ? null : i;
    setOpen(next);
    setShown(i);
    // Closing a text on a phone leads back to the full list.
    keep(next === null ? list.current.querySelector('button') : button);
  };

  const peek = (i) => (e) => {
    if (e.pointerType !== 'mouse') return;
    setHeld(i !== null);
    if (open === null && i !== null) setShown(i);
  };

  return (
    <section id="expertise" className={s.services} aria-labelledby="services-title">
      <div ref={stage} className={`field ${s.stage}`} data-open={open !== null}>
        <span className="half" aria-hidden="true" />
        <Stage scene={shown} className={s.canvas} />
        <Top />
        <div className={s.title}>
          <p className="kicker flip">{services.kicker}</p>
          <Heading as="h1" id="services-title" lines={services.title} />
        </div>
      </div>

      <div ref={list} className={s.list}>
        {services.items.map(({ title, text }, i) => (
          <div key={title} className={s.item} data-open={open === i} data-shown={shown === i}>
            <h2>
              <button
                type="button"
                aria-expanded={open === i}
                aria-controls={`service-${i + 1}`}
                onClick={(e) => choose(i, e.currentTarget)}
                onPointerEnter={peek(i)}
                onPointerLeave={peek(null)}
              >
                <span>{title}</span>
                <i aria-hidden="true" />
              </button>
            </h2>
            <div id={`service-${i + 1}`} className={s.panel} inert={open !== i}>
              <div>
                {sentences(text).map((sentence) => (
                  <p key={sentence}>{sentence}</p>
                ))}
              </div>
            </div>
          </div>
        ))}
        <noscript>
          <style>{`.${s.panel}{grid-template-rows:1fr!important;visibility:visible!important}`}</style>
        </noscript>
      </div>
    </section>
  );
}
