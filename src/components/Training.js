import Image from 'next/image';
import { training } from '@/content/site';
import reading from '@/images/training.jpg';
import s from './Training.module.css';

export default function Training() {
  const { title, lead, paragraphs, programmes, closing, imageAlt } = training;
  return (
    <section id="mediationtraining" className={`grid ${s.training}`} aria-labelledby="training-title">
      <h2 id="training-title" className="heading">
        {title}
      </h2>
      <p className={`lead ${s.lead}`}>{lead}</p>
      <Image
        className={s.photo}
        src={reading}
        alt={imageAlt}
        placeholder="blur"
        sizes="(min-width: 60rem) 54vw, 100vw"
      />
      <div className={s.story}>
        {paragraphs.map((text) => (
          <p key={text.slice(0, 24)}>{text}</p>
        ))}
      </div>
      <div className={s.programmes}>
        <p>{programmes.intro}</p>
        <ul>
          {programmes.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <p className={s.closing}>{closing}</p>
    </section>
  );
}
