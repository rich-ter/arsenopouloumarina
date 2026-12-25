import { services } from '@/content/site';
import s from './Services.module.css';

// One sentence per paragraph: the same words, easier to take in.
const sentences = (text) => text.split(/(?<=\.)\s+(?=[Α-ΩΆΈΉΊΌΎΏ])/);

export default function Services() {
  return (
    <div className={s.services}>
      {services.items.map(({ title, text }, i) => (
        <section key={title} id={`service-${i + 1}`} aria-labelledby={`service-title-${i + 1}`}>
          <h2 id={`service-title-${i + 1}`}>{title}</h2>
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
