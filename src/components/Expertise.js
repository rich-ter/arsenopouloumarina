import { services } from '@/content/site';
import table from '@/images/office-2.jpg';
import Areas from './Areas';
import Photo from './Photo';
import s from './Expertise.module.css';

export default function Expertise() {
  return (
    <section id="services" className={s.expertise} aria-labelledby="expertise-title">
      <div>
        <p className="kicker">{services.kicker}</p>
        <h2 id="expertise-title">{services.title}</h2>
      </div>
      <Areas page="/ypiresies" />
      <Photo
        className={s.photo}
        src={table}
        alt={services.tableAlt}
        focus="46% 50%"
        sizes="(min-width: 64rem) 42vw, 100vw"
      />
    </section>
  );
}
