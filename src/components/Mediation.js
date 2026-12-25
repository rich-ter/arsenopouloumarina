import Image from 'next/image';
import { mediation } from '@/content/site';
import board from '@/images/mediation.jpg';
import s from './Mediation.module.css';

export default function Mediation() {
  return (
    <section id="mediation" aria-labelledby="mediation-title">
      <div className={s.frame}>
        <Image src={board} alt={mediation.imageAlt} placeholder="blur" sizes="100vw" />
      </div>
      <div className={`grid ${s.body}`}>
        <h2 id="mediation-title" className="heading">
          {mediation.title}
        </h2>
        <div className={s.text}>
          <p className="lead">{mediation.lead}</p>
          <p>{mediation.text}</p>
        </div>
      </div>
    </section>
  );
}
