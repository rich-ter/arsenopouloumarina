import { reach } from '@/content/shared';
import LocationMap from './LocationMap';
import s from './Location.module.css';

// Where the office is: a map, with the address and the way there on a card over it.
export default function Location({ t: { lang, contact } }) {
  const { title, directions, ...labels } = contact.map;
  return (
    <section id="location" className={s.location} aria-labelledby="location-title">
      <LocationMap lang={lang} place={reach.place} labels={labels} />
      <div className={s.card}>
        <h2 id="location-title" className="ink" data-reveal="">
          {title}
        </h2>
        <p>{contact.address}</p>
        <a className="button light" href={reach.directionsHref} target="_blank" rel="noopener">
          {directions}
        </a>
      </div>
    </section>
  );
}
