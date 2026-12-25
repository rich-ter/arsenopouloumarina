import { hero, services } from '@/content/site';
import library from '@/images/office-1.jpg';
import Areas from './Areas';
import Split from './Split';
import s from './ServicesHero.module.css';

export default function ServicesHero() {
  return (
    <Split
      className={s.hero}
      photo={{ src: library, alt: services.imageAlt, focus: '26% 50%', preload: true, fetchPriority: 'high' }}
    >
      <p className={`kicker ${s.kicker}`}>{services.kicker}</p>
      <h1>{services.title}</h1>
      <p className={s.role}>
        {hero.name}, {hero.role}
      </p>
      <Areas dark />
    </Split>
  );
}
