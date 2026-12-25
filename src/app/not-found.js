import Link from 'next/link';
import { notFound, pages } from '@/content/site';

export const metadata = { title: notFound.title };

export default function NotFound() {
  const { home, services } = pages;
  return (
    <main id="main" className="missing">
      <h1>
        {notFound.title} <span className="under">{notFound.text}</span>
      </h1>
      <p className="actions">
        <Link className="button light" href={home.href}>
          {home.label}
        </Link>
        <Link className="button outline" href={services.href}>
          {services.label}
        </Link>
      </p>
    </main>
  );
}
