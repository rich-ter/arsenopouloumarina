import Image from 'next/image';
import { mediation } from '@/content/site';
import board from '@/images/whiteboard.jpg';
import s from './Mediation.module.css';

export default function Mediation() {
  const { title, lead, paragraphs, imageAlt } = mediation;
  return (
    <section id="mediation" aria-labelledby="mediation-title">
      <div className={s.photo}>
        <Image src={board} alt={imageAlt} placeholder="blur" sizes="100vw" />
      </div>
      <div className={s.text}>
        <h2 id="mediation-title">{title}</h2>
        <div>
          <p className="lead">{lead}</p>
          {paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
