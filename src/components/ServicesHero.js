import { services } from '@/content/site';
import library from '@/images/grafeio-diamesolavisis-larisa-vivliothiki.jpg';
import Areas from './Areas';
import Split from './Split';
import s from './ServicesHero.module.css';

export default function ServicesHero() {
  return (
    <Split
      className={s.hero}
      photo={{ src: library, alt: services.imageAlt, focus: '30% 50%', preload: true, fetchPriority: 'high' }}
    >
      <p className={`kicker ${s.kicker}`}>{services.kicker}</p>
      <h1>
        {services.title} <span className="under">{services.intro}</span>
      </h1>
      <Areas dark />
    </Split>
  );
}
