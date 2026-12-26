import Image from 'next/image';
import Link from 'next/link';
import shelves from '@/images/marina-arsenopoulou-pistopoiiseis.jpg';
import p from './Points.module.css';
import s from './WhyUs.module.css';

export default function WhyUs({ t }) {
  const { title, points, closing, imageAlt } = t.whyUs;
  const marina = t.pages.practitioner;
  return (
    <section id="why-us" aria-labelledby="why-title">
      <div className={p.points}>
        <h2 id="why-title" className="ink" data-reveal="">
          {title}
        </h2>
        <ul>
          {points.map(({ open, rest }) => (
            <li key={open} className="rule" data-reveal="">
              <strong className="ink">{open}</strong> {rest}
            </li>
          ))}
        </ul>
      </div>
      <div className={s.closing}>
        <Image src={shelves} alt={imageAlt} placeholder="blur" sizes="100vw" />
        <div>
          <p className="ink" data-reveal="">
            {closing}
          </p>
          <Link className="button outline" href={marina.href}>
            {marina.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
