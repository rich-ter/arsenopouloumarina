import Image from 'next/image';
import { whyUs } from '@/content/site';
import shelves from '@/images/certificates.jpg';
import s from './WhyUs.module.css';

export default function WhyUs() {
  return (
    <section id="why-us" className={`plaster ${s.why}`} aria-labelledby="why-title">
      <div className={`grid ${s.body}`}>
        <Image
          className={s.photo}
          src={shelves}
          alt={whyUs.imageAlt}
          placeholder="blur"
          sizes="(min-width: 60rem) 46vw, 100vw"
        />
        <div className={s.text}>
          <h2 id="why-title" className="heading">
            {whyUs.title}
          </h2>
          {whyUs.reasons.map((reason) => (
            <p key={reason}>{reason}</p>
          ))}
          <p className={s.closing}>{whyUs.closing}</p>
        </div>
      </div>

      <dl className={`grid ${s.figures}`}>
        {whyUs.figures.map(({ value, label }) => (
          <div key={label} className={s.figure}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
