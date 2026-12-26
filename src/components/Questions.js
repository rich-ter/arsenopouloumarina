import Link from 'next/link';
import p from './Points.module.css';
import s from './Questions.module.css';

// Questions and short answers. They are written out in full, with nothing to open, so that people and search engines read
// the same thing.
export default function Questions({ t }) {
  const { title, items } = t.questions;
  return (
    <section id="questions" className={p.points} aria-labelledby="questions-title">
      <h2 id="questions-title" className="ink" data-reveal="">
        {title}
      </h2>
      <ul>
        {items.map(({ question, answer, link }) => {
          const [before, after] = answer.split(link?.words);
          return (
            <li key={question} className="rule" data-reveal="">
              <h3 className="ink">{question}</h3>
              <p>
                {before}
                {link && (
                  <Link className={s.link} href={link.href}>
                    {link.words}
                  </Link>
                )}
                {after}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
