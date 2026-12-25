'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { contact, hero, menu, pages } from '@/content/site';
import Icon from './Icon';
import s from './Header.module.css';

export default function Header() {
  const path = usePathname();
  const panel = useRef(null);
  const phone = contact.phones[0];
  const close = () => panel.current.close();

  return (
    <header className={s.header}>
      <Link href="/" className={s.name}>
        {hero.name}
      </Link>

      <nav className={s.nav} aria-label="Κύρια πλοήγηση">
        {[pages.services, pages.practitioner].map(({ href, label }) => (
          <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}>
            {label}
          </Link>
        ))}
        <a href="#contact">{contact.title}</a>
      </nav>

      <a className={s.phone} href={phone.href} aria-label={`Κλήση ${phone.label}`}>
        <Icon name="phone" />
        <span>{phone.label}</span>
      </a>
      <button type="button" className={s.open} aria-label="Άνοιγμα μενού" onClick={() => panel.current.showModal()}>
        <Icon name="menu" size={28} />
      </button>

      <dialog ref={panel} className={s.panel} aria-label={menu.title}>
        <div className={s.bar}>
          <Link href="/" className={s.name} onClick={close}>
            {hero.name}
          </Link>
          <button type="button" aria-label="Κλείσιμο μενού" onClick={close}>
            <Icon name="close" size={28} />
          </button>
        </div>
        <nav aria-label={menu.title}>
          <ul>
            {menu.items.map(({ href, label }) => (
              <li key={label}>
                <Link href={href} onClick={close}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className={s.reach}>
          {contact.phones.map(({ href, label }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
      </dialog>
    </header>
  );
}
