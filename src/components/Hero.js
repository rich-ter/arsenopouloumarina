import Link from 'next/link';
import { reach } from '@/content/shared';
import marina from '@/images/marina-arsenopoulou-diamesolavitria-larisa.jpg';
import Credentials from './Credentials';
import Icon from './Icon';
import Split from './Split';
import s from './Hero.module.css';

export default function Hero({ t }) {
  const { hero, pages } = t;
  const phone = reach.phones[0];
  return (
    <Split
      id="home"
      className={s.hero}
      photo={{
        src: marina,
        alt: hero.imageAlt,
        focus: 'var(--face)',
        placeholder: 'blur',
        preload: true,
        fetchPriority: 'high',
      }}
    >
      <h1 className="ink">
        {hero.title}{' '}
        <span className={`under ${s.name}`}>
          {hero.name} <span>{hero.role}</span>
        </span>
      </h1>
      <div className={`actions follow ${s.actions}`} style={{ '--wait': '0.6s' }}>
        <Link className="button light" href={pages.contact.href}>
          {pages.contact.label}
        </Link>
        <a className="button outline" href={phone.href}>
          <Icon name="phone" size={20} />
          {phone.label}
        </a>
      </div>
      <Credentials t={t} />
    </Split>
  );
}
