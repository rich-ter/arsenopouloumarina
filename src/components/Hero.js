import Image from 'next/image';
import { hero } from '@/content/site';
import room from '@/images/marina-room.jpg';
import s from './Hero.module.css';

const COLUMNS = 14;

export default function Hero() {
  return (
    <section id="home" className={`plaster ${s.hero}`}>
      <h1 className={s.title} aria-label={hero.spoken}>
        {hero.rows.map((row) => (
          <span key={row} className={s.row} aria-hidden="true">
            {[...row].map((letter, i) => (
              <span
                key={i}
                style={{
                  gridColumn: (COLUMNS - row.length) / 2 + i + 1,
                  '--from-centre': Math.abs(i - (row.length - 1) / 2),
                }}
              >
                {letter}
              </span>
            ))}{' '}
          </span>
        ))}
      </h1>

      <Image
        className={s.photo}
        src={room}
        alt="Η Μαρίνα Αρσενοπούλου στο γραφείο της, κάτω από έναν πίνακα με ροδιά"
        sizes="(min-aspect-ratio: 5/4) 67vh, 100vw"
        placeholder="blur"
        preload
        fetchPriority="high"
      />

      <div className={s.details}>
        <p className={s.name}>{hero.name}</p>
        <a className={s.action} href="#contact">
          {hero.action}
        </a>
        <ul className={s.credentials}>
          {hero.credentials.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
