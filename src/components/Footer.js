import Image from 'next/image';
import Link from 'next/link';
import { credit, reach } from '@/content/shared';
import logo from '@/images/richterlabs.png';
import s from './Footer.module.css';

// The details are left out, by the styles, on the pages that show them in full just above.
export default function Footer({ t: { contact, hero, menu } }) {
  // Whole pages in the first column, sections of them in the second.
  const links = [...menu.items].sort((a, b) => a.href.includes('#') - b.href.includes('#'));
  return (
    <footer className={s.footer}>
      <div className={s.brand}>
        <p>{hero.name}</p>
        <p>{hero.title}</p>
        <address>
          <a href={reach.mapHref} target="_blank" rel="noopener">
            {contact.address}
          </a>
          {reach.phones.map(({ label, href }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
          <a href={`mailto:${reach.email}`}>{reach.email}</a>
        </address>
      </div>
      <nav aria-labelledby="footer-menu">
        <p id="footer-menu">{menu.title}</p>
        <ul>
          {links.map(({ href, label }) => (
            <li key={label}>
              <Link href={href}>{label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className={s.credit}>
        <p>{credit.title}</p>
        <a href={credit.href} target="_blank" rel="noopener">
          {/* Served as it is: compressing it again blurs the small lettering. */}
          <Image src={logo} alt="Richterlabs" unoptimized />
        </a>
      </div>
    </footer>
  );
}
