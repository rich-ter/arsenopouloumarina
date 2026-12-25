import Link from 'next/link';
import { pages } from '@/content/site';
import s from './Doors.module.css';

// The way into the other two pages, each already in its own colours.
export default function Doors() {
  const [, services, marina] = pages;
  return (
    <nav className={s.doors} aria-label="Περισσότερες σελίδες">
      <Link href={services.href} className={`field pair-services ${s.door}`}>
        <span className="half" aria-hidden="true" />
        <span className={`shape ${s.one}`} aria-hidden="true" />
        <span className={`shape ${s.two}`} aria-hidden="true" />
        <span className="flip">{services.label}</span>
      </Link>
      <Link href={marina.href} className={`field pair-marina ${s.door}`}>
        <span className="half" aria-hidden="true" />
        <span className={`shape ${s.big}`} aria-hidden="true" />
        <span className={`shape ${s.small}`} aria-hidden="true" />
        <span className="flip">{marina.label}</span>
      </Link>
    </nav>
  );
}
