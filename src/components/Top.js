import Link from 'next/link';
import { contact, hero } from '@/content/site';
import s from './Top.module.css';

// Her name on one side of the line, the phone on the other.
export default function Top() {
  const phone = contact.phones[0];
  return (
    <div className={s.top}>
      <Link href="/" className="flip">
        {hero.name}
      </Link>
      <a href={phone.href} className="flip">
        {phone.label}
      </a>
    </div>
  );
}
