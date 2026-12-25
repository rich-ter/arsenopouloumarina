'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { contact, pages } from '@/content/site';
import s from './Dock.module.css';

export default function Dock() {
  const path = usePathname();
  return (
    <nav className={s.dock} aria-label="Κύρια πλοήγηση">
      <ul>
        {pages.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} aria-current={path === href ? 'page' : undefined}>
              {label}
            </Link>
          </li>
        ))}
        <li>
          <a href="#contact" aria-label={contact.title[0]}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6.2 3.5h2.9l1.6 4.3-2.1 1.5a12.6 12.6 0 0 0 6.1 6.1l1.5-2.1 4.3 1.6v2.9a2.2 2.2 0 0 1-2.4 2.2A16.4 16.4 0 0 1 4 5.9a2.2 2.2 0 0 1 2.2-2.4Z" />
            </svg>
            <span>{contact.title[0]}</span>
          </a>
        </li>
      </ul>
    </nav>
  );
}
