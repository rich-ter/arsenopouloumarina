'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from './Icon';
import s from './Header.module.css';

// Changing language opens the same page in the other one, at the section being read.
const keepPlace = (e) => {
  const passed = [...document.querySelectorAll('main [id]:is(section, div), #contact')].filter(
    (el) => el.getBoundingClientRect().top < innerHeight / 3,
  );
  e.currentTarget.hash = scrollY > innerHeight / 3 && passed.length ? passed.at(-1).id : '';
  try {
    sessionStorage.setItem('kept', '1'); // see Shell.js
  } catch {}
};

export default function Header({ lang, languages, name, links, home, contact, reach, menu, labels }) {
  const path = usePathname();
  const panel = useRef(null);
  const phone = reach.phones[0];
  const close = () => panel.current.close();

  const page = languages.flatMap(({ hrefs }) => Object.entries(hrefs)).find(([, href]) => href === path)?.[0] ?? 'home';
  const choice = (full) =>
    languages.map((other) => (
      <a
        key={other.lang}
        href={other.hrefs[page]}
        lang={other.lang}
        hrefLang={other.lang}
        aria-label={full ? undefined : `${other.short}, ${other.language}`}
        aria-current={other.lang === lang ? 'true' : undefined}
        onClick={keepPlace}
      >
        {full ? other.language : other.short}
      </a>
    ));

  return (
    <header className={s.header}>
      <Link href={home} className={s.name}>
        {name}
      </Link>

      <nav className={s.nav} aria-label={labels.navigation}>
        {links.map(({ href, label }) => (
          <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}>
            {label}
          </Link>
        ))}
        <a href="#contact">{contact}</a>
      </nav>

      <div className={s.languages} role="group" aria-label={labels.language}>
        {choice(false)}
      </div>
      <a className={s.phone} href={phone.href} aria-label={`${labels.call} ${phone.label}`}>
        <Icon name="phone" />
        <span>{phone.label}</span>
      </a>
      <button type="button" className={s.open} aria-label={labels.openMenu} onClick={() => panel.current.showModal()}>
        <Icon name="menu" size={28} />
      </button>

      <dialog ref={panel} className={s.panel} aria-label={menu.title}>
        <div className={s.bar}>
          <Link href={home} className={s.name} onClick={close}>
            {name}
          </Link>
          <button type="button" aria-label={labels.closeMenu} onClick={close}>
            <Icon name="close" size={28} />
          </button>
        </div>
        <nav aria-label={menu.title}>
          <ul>
            {menu.items.map(({ href, label }, i) => (
              <li key={label} style={{ '--i': i }}>
                <Link href={href} onClick={close}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className={s.foot}>
          <p className={s.reach}>
            {reach.phones.map(({ href, label }) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
            <a href={`mailto:${reach.email}`}>{reach.email}</a>
          </p>
          <div className={s.languages} role="group" aria-label={labels.language}>
            {choice(true)}
          </div>
        </div>
      </dialog>
    </header>
  );
}
