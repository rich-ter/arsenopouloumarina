import { mediation } from '@/content/site';
import Board from './Board';
import s from './Mediation.module.css';

export default function Mediation() {
  const { title, lead, paragraphs } = mediation;
  return (
    <section id="mediation" aria-labelledby="mediation-title">
      <Board />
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
