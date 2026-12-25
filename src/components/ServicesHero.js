import library from '@/images/grafeio-diamesolavisis-larisa-vivliothiki.jpg';
import Areas from './Areas';
import Split from './Split';
import s from './ServicesHero.module.css';

export default function ServicesHero({ t }) {
  const { services } = t;
  return (
    <Split
      className={s.hero}
      photo={{
        src: library,
        alt: services.imageAlt,
        focus: '30% 50%',
        placeholder: 'blur',
        preload: true,
        fetchPriority: 'high',
      }}
    >
      <p className={`kicker ink ${s.kicker}`}>{services.kicker}</p>
      <h1 className="ink">
        {services.title} <span className="under">{services.intro}</span>
      </h1>
      <Areas t={t} dark />
    </Split>
  );
}
