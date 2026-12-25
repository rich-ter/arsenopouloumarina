import { hero, practitioner } from '@/content/site';
import portrait from '@/images/marina-arsenopoulou-dikigoros-larisa.jpg';
import Credentials from './Credentials';
import Split from './Split';
import s from './Profile.module.css';

export default function Profile() {
  const { kicker, title, points, imageAlt } = practitioner;
  return (
    <>
      <Split
        className={s.hero}
        photo={{ src: portrait, alt: imageAlt, focus: '50% 22%', preload: true, fetchPriority: 'high' }}
      >
        <p className={`kicker ${s.kicker}`}>{kicker}</p>
        <h1>
          {title} <span className="under">{hero.role}</span>
        </h1>
        <Credentials />
      </Split>
      <div className={s.story}>
        {points.map(({ open, rest }) => (
          <p key={open}>
            <strong>{open}</strong> <span>{rest}</span>
          </p>
        ))}
      </div>
    </>
  );
}
