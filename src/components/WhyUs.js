import { getImageProps } from 'next/image';
import Link from 'next/link';
import shelves from '@/images/marina-arsenopoulou-pistopoiiseis.jpg';
import cedr from '@/images/marina-arsenopoulou-pistopoiiseis-cedr.jpg';
import p from './Points.module.css';
import s from './WhyUs.module.css';

export default function WhyUs({ t }) {
  const { title, points, closing, imageAlt } = t.whyUs;
  const marina = t.pages.practitioner;
  const { props: wide } = getImageProps({ src: shelves, alt: imageAlt, sizes: '100vw' });
  // A phone is too narrow for the whole cabinet, so it gets its own crop: the CEDR certificate and its neighbours.
  const { props: phone } = getImageProps({ src: cedr, alt: imageAlt, sizes: '100vw' });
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
        <picture>
          <source media="(max-width: 40rem)" srcSet={phone.srcSet} sizes={phone.sizes} />
          <img {...wide} alt={imageAlt} />
        </picture>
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
