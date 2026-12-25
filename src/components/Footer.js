import Image from 'next/image';
import Link from 'next/link';
import { credit } from '@/content/shared';
import logo from '@/images/richterlabs.png';
import s from './Footer.module.css';

export default function Footer({ t: { hero, menu } }) {
  return (
    <footer className={s.footer}>
      <div className={s.brand}>
        <p>{hero.name}</p>
        <p>{hero.title}</p>
      </div>
      <nav aria-labelledby="footer-menu">
        <p id="footer-menu">{menu.title}</p>
        <ul>
          {menu.items.map(({ href, label }) => (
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
