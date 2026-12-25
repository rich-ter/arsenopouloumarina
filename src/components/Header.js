'use client';

import { useEffect, useRef, useState } from 'react';
import { contact, credit, footerNav, hero, nav } from '@/content/site';
import { CloseIcon, MenuIcon, PhoneIcon } from './Icons';
import s from './Header.module.css';

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState(null);
  const menu = useRef(null);

  useEffect(() => {
    // Clear over the wall; solid as soon as the title would slide beneath it.
    const past = new IntersectionObserver(([entry]) => setSolid(entry.boundingClientRect.top < entry.rootBounds.top), {
      rootMargin: '-64px 0px 0px 0px',
      threshold: 1,
    });
    past.observe(document.querySelector('h1 > span'));

    // A section is current while it crosses the middle of the screen.
    const spy = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          setActive((id) => (isIntersecting ? target.id : id === target.id ? null : id));
        }
      },
      { rootMargin: '-45% 0px -54% 0px' },
    );
    nav.forEach(({ id }) => spy.observe(document.getElementById(id)));

    return () => {
      past.disconnect();
      spy.disconnect();
    };
  }, []);

  const close = () => menu.current.close();

  return (
    <>
      <noscript>
        <style>{`.${s.bar}{background:var(--wall)!important;color:var(--ink)!important}`}</style>
      </noscript>
      <header className={s.bar} data-solid={solid}>
        <a href="#home" className={s.name}>
          {hero.name}
        </a>

        <nav className={s.links} aria-label="Κύρια πλοήγηση">
          <ul>
            {nav.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={active === id ? 'true' : undefined}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={s.tools}>
          <a href={contact.phones[0].href} aria-label={`Κλήση ${contact.phones[0].label}`}>
            <PhoneIcon />
          </a>
          <button type="button" aria-label="Άνοιγμα μενού" onClick={() => menu.current.showModal()}>
            <MenuIcon />
          </button>
        </div>

        <dialog ref={menu} className={`plaster ${s.menu}`} aria-label="Μενού">
          <button type="button" className={s.close} aria-label="Κλείσιμο μενού" onClick={close}>
            <CloseIcon />
          </button>
          <ul>
            {footerNav.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} onClick={close}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <p>{credit.short}</p>
        </dialog>
      </header>
    </>
  );
}
