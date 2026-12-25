import Image from 'next/image';
import { contact, credit, footerNav } from '@/content/site';
import logo from '@/images/richterlabs.png';
import s from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={`grid ${s.footer}`}>
      <nav className={s.menu} aria-labelledby="footer-menu">
        <h2 id="footer-menu">Μενού</h2>
        <ul>
          {footerNav.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div className={s.reach}>
        <h2>{contact.title}</h2>
        <p>
          {contact.phones.map(({ label, href }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </p>
        <p>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
        <p>{contact.address}</p>
      </div>
      <div className={s.credit}>
        <h2>{credit.title}</h2>
        <a href={credit.href} target="_blank" rel="noopener">
          <Image src={logo} alt="Richterlabs" sizes="220px" />
        </a>
      </div>
    </footer>
  );
}
