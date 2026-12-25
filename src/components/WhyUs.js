import Image from 'next/image';
import { whyUs } from '@/content/site';
import shelves from '@/images/certificates.jpg';
import Count from './Count';
import Field from './Field';
import Heading from './Heading';
import Point from './Point';
import s from './WhyUs.module.css';

export default function WhyUs() {
  const { title, points, closing, figures, imageAlt } = whyUs;
  return (
    <section id="why-us" aria-labelledby="why-title">
      <Field className={s.board}>
        <div className={s.head}>
          <Heading id="why-title" lines={title} />
        </div>
        <dl>
          {figures.map(({ value, label }) => (
            <div key={label} className={s.cell}>
              <dt className="flip">{label}</dt>
              <dd className="flip">
                <Count value={value} />
              </dd>
            </div>
          ))}
        </dl>
        <span className={`shape ${s.roller}`} aria-hidden="true" />
      </Field>

      <div className={s.pair}>
        <Image src={shelves} alt={imageAlt} placeholder="blur" sizes="(min-width: 60rem) 50vw, 100vw" />
        <div className={s.points}>
          {points.map((point) => (
            <Point key={point.open} {...point} />
          ))}
        </div>
      </div>

      <Field className={s.closing}>
        <span className={`shape ${s.sun}`} aria-hidden="true" />
        <p className="say flip">{closing}</p>
      </Field>
    </section>
  );
}
