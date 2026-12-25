import s from './Services.module.css';

// One sentence per paragraph: the same words, easier to take in.
const sentences = (text) => text.split(/(?<=\.)\s+(?=\p{Lu})/u);

export default function Services({ t }) {
  return (
    <div className={s.services}>
      {t.services.items.map(({ title, text }, i) => (
        <section
          key={title}
          id={`service-${i + 1}`}
          className={i ? 'rule' : undefined}
          data-reveal=""
          aria-labelledby={`service-title-${i + 1}`}
        >
          <h2 id={`service-title-${i + 1}`} className="ink">
            {title}
          </h2>
          <div>
            {sentences(text).map((sentence) => (
              <p key={sentence}>{sentence}</p>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
