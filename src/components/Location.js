import { reach } from '@/content/shared';
import { size, streetNames } from '@/lib/map';
import s from './Location.module.css';

// Where the office is: a map in the colours of the site, with the address and the way there on a card over it. The drawing
// is a file of its own; the names lie over it, so that they are in the site's typeface and in the language of the page.
export default async function Location({ t: { lang, contact } }) {
  const { title, directions, label } = contact.map;
  const names = await streetNames(lang, 'Ίωνος Δραγούμη');
  return (
    <section id="location" className={s.location} aria-labelledby="location-title">
      <a className={s.map} href={reach.mapHref} target="_blank" rel="noopener" aria-label={label}>
        <span className={s.sheet}>
          {/* eslint-disable-next-line @next/next/no-img-element -- a drawing: there is nothing to optimise */}
          <img src="/map-larisa.svg" alt="" width={size.width} height={size.height} loading="lazy" decoding="async" />
          <svg viewBox={`0 0 ${size.width} ${size.height}`} className={s.names} aria-hidden="true">
            {names.map(({ name, ours, x, y, angle }) => (
              <text
                key={`${name} ${x}`}
                className={ours ? s.ours : undefined}
                transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle.toFixed(1)})`}
                dy=".33em"
              >
                {name}
              </text>
            ))}
          </svg>
          <svg className={s.pin} viewBox="0 0 48 60" width="48" height="60" aria-hidden="true">
            <path d="M24 58C24 58 45 38.5 45 23.5a21 21 0 1 0-42 0C3 38.5 24 58 24 58Z" />
            <circle cx="24" cy="23.5" r="7.5" />
          </svg>
        </span>
      </a>
      <div className={s.card}>
        <h2 id="location-title" className="ink" data-reveal="">
          {title}
        </h2>
        <p>{contact.address}</p>
        <a className="button light" href={reach.directionsHref} target="_blank" rel="noopener">
          {directions}
        </a>
      </div>
      <a className={s.credit} href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">
        © OpenMapTiles © OpenStreetMap
      </a>
    </section>
  );
}
