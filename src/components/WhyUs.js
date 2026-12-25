import Image from 'next/image';
import Link from 'next/link';
import { pages, whyUs } from '@/content/site';
import shelves from '@/images/marina-arsenopoulou-pistopoiiseis.jpg';
import s from './WhyUs.module.css';

export default function WhyUs() {
  const { title, points, closing, imageAlt } = whyUs;
  const marina = pages.practitioner;
  return (
    <section id="why-us" aria-labelledby="why-title">
      <div className={s.reasons}>
        <h2 id="why-title">{title}</h2>
        <ul>
          {points.map(({ open, rest }) => (
            <li key={open}>
              <strong>{open}</strong> {rest}
            </li>
          ))}
        </ul>
      </div>
      <div className={s.closing}>
        <Image src={shelves} alt={imageAlt} placeholder="blur" sizes="100vw" />
        <div>
          <p>{closing}</p>
          <Link className="button outline" href={marina.href}>
            {marina.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
