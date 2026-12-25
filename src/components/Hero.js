import Image from 'next/image';
import { hero } from '@/content/site';
import marina from '@/images/marina-cutout.webp';
import Field from './Field';
import Sway from './Sway';
import Top from './Top';
import s from './Hero.module.css';

export default function Hero() {
  const [first, second, third] = hero.title;
  return (
    <Field as="section" id="home" className={s.hero} line={<Sway className={s.line} />}>
      <span className={`shape ${s.circle}`} aria-hidden="true" />
      <span className={`shape ${s.square}`} aria-hidden="true" />

      <div className={s.screen}>
        <Top />
        <h1 className={`flip ${s.title}`}>
          <span>{first}</span> <span>{second}</span> <span>{third}</span>
        </h1>
        <Image
          className={s.marina}
          src={marina}
          alt={hero.imageAlt}
          sizes="(min-width: 48rem) 52vh, 86vw"
          preload
          fetchPriority="high"
        />
      </div>

      <ul className={s.credentials}>
        {hero.credentials.map((line) => (
          <li key={line} className="flip">
            {line}
          </li>
        ))}
      </ul>
    </Field>
  );
}
