import Board from './Board';
import s from './Mediation.module.css';

export default function Mediation({ t }) {
  const { title, lead, paragraphs } = t.mediation;
  return (
    <section id="mediation" aria-labelledby="mediation-title">
      <Board t={t} />
      <div className={s.text}>
        <h2 id="mediation-title" className="ink" data-reveal="">
          {title}
        </h2>
        <div>
          <p className="lead ink" data-reveal="">
            {lead}
          </p>
          {paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
