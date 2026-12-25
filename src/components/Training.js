import reading from '@/images/marina-arsenopoulou-ekpaidefsi-diamesolaviton.jpg';
import Photo from './Photo';
import s from './Training.module.css';

export default function Training({ t }) {
  const { title, lead, paragraphs, programmes, closing, imageAlt } = t.training;
  return (
    <section id="mediationtraining" className={s.training} aria-labelledby="training-title">
      <div className={s.head}>
        <h2 id="training-title" className="ink" data-reveal="">
          {title}
        </h2>
        <p className="lead ink" data-reveal="">
          {lead}
        </p>
      </div>
      <Photo className={s.photo} src={reading} alt={imageAlt} focus="34% 50%" sizes="(min-width: 64rem) 44vw, 100vw" />
      <div className={s.text}>
        {paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
        <p>{programmes.intro}</p>
        <ul>
          {programmes.list.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        <p>{closing}</p>
      </div>
    </section>
  );
}
