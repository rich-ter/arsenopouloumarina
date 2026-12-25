import portrait from '@/images/marina-arsenopoulou-dikigoros-larisa.jpg';
import Credentials from './Credentials';
import Split from './Split';
import s from './Profile.module.css';

export default function Profile({ t }) {
  const { kicker, title, points, imageAlt } = t.practitioner;
  return (
    <>
      <Split
        className={s.hero}
        photo={{
          src: portrait,
          alt: imageAlt,
          focus: '50% 22%',
          placeholder: 'blur',
          preload: true,
          fetchPriority: 'high',
        }}
      >
        <p className={`kicker ink ${s.kicker}`}>{kicker}</p>
        <h1 className="ink">
          {title} <span className="under">{t.hero.role}</span>
        </h1>
        <Credentials t={t} />
      </Split>
      <div id="story" className={s.story}>
        {points.map(({ open, rest }) => (
          <p key={open} className="rule" data-reveal="">
            <strong className="ink">{open}</strong> <span>{rest}</span>
          </p>
        ))}
      </div>
    </>
  );
}
