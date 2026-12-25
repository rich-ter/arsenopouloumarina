import Image from 'next/image';
import { practitioner } from '@/content/site';
import portrait from '@/images/marina-portrait.jpg';
import s from './Practitioner.module.css';

export default function Practitioner() {
  return (
    <section id="practitioner" className={s.bio} aria-labelledby="practitioner-title">
      <div className={s.portrait}>
        <Image src={portrait} alt={practitioner.imageAlt} placeholder="blur" sizes="(min-width: 60rem) 50vw, 100vw" />
      </div>
      <div className={s.text}>
        <p className="kicker">{practitioner.kicker}</p>
        <h2 id="practitioner-title" className="heading">
          {practitioner.title}
        </h2>
        <div className={s.story}>
          {practitioner.paragraphs.map((text) => (
            <p key={text.slice(0, 24)}>{text}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
