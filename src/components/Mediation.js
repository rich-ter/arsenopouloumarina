import Image from 'next/image';
import { mediation } from '@/content/site';
import board from '@/images/mediation.jpg';
import Field from './Field';
import Heading from './Heading';
import Point from './Point';
import s from './Mediation.module.css';

export default function Mediation() {
  const { title, statement, points, imageAlt } = mediation;
  return (
    <section id="mediation" aria-labelledby="mediation-title">
      <Field className={s.band}>
        <span className={`shape ${s.left}`} aria-hidden="true" />
        <span className={`shape ${s.right}`} aria-hidden="true" />
        <Heading id="mediation-title" lines={title} />
      </Field>
      <div className={s.pair}>
        <Image src={board} alt={imageAlt} placeholder="blur" sizes="(min-width: 60rem) 50vw, 100vw" />
        <p className={`say ${s.statement}`}>{statement}</p>
      </div>
      <div className={s.points}>
        {points.map((point) => (
          <Point key={point.open} {...point} />
        ))}
      </div>
    </section>
  );
}
