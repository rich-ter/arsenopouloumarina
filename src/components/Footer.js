import Image from 'next/image';
import Link from 'next/link';
import { credit, hero, menu } from '@/content/site';
import logo from '@/images/richterlabs.png';
import Seal from './Seal';
import s from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={s.footer}>
      <Seal className={s.seal} />
      <div className={s.brand}>
        <p>{hero.name}</p>
        <p>{hero.title}</p>
      </div>
      <nav aria-labelledby="footer-menu">
        <h2 id="footer-menu">{menu.title}</h2>
        <ul>
          {menu.items.map(({ href, label }) => (
            <li key={label}>
              <Link href={href}>{label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <div>
        <h2>{credit.title}</h2>
        <a href={credit.href} target="_blank" rel="noopener">
          <Image src={logo} alt="Richterlabs" sizes="200px" />
        </a>
      </div>
    </footer>
  );
}
