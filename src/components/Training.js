import Image from 'next/image';
import { training } from '@/content/site';
import desk from '@/images/training.jpg';
import Field from './Field';
import Heading from './Heading';
import Point from './Point';
import s from './Training.module.css';

export default function Training() {
  const { title, statement, points, imageAlt } = training;
  return (
    <section id="mediationtraining" aria-labelledby="training-title">
      <Field className={s.band}>
        <span className={`shape ${s.square}`} aria-hidden="true" />
        <span className={`shape ${s.inner}`} aria-hidden="true" />
        <Heading id="training-title" lines={title} />
      </Field>
      <div className={s.pair}>
        <p className={`say ${s.statement}`}>{statement}</p>
        <Image src={desk} alt={imageAlt} placeholder="blur" sizes="(min-width: 60rem) 50vw, 100vw" />
      </div>
      <div className={s.points}>
        {points.map((point) => (
          <Point key={point.open} {...point} />
        ))}
      </div>
    </section>
  );
}
