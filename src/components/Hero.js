import { contact, hero } from '@/content/site';
import marina from '@/images/marina-arsenopoulou-diamesolavitria-larisa.jpg';
import Credentials from './Credentials';
import Icon from './Icon';
import Split from './Split';
import s from './Hero.module.css';

export default function Hero() {
  const phone = contact.phones[0];
  return (
    <Split
      id="home"
      className={s.hero}
      photo={{ src: marina, alt: hero.imageAlt, focus: 'var(--face)', preload: true, fetchPriority: 'high' }}
    >
      <h1>
        {hero.title}{' '}
        <span className={`under ${s.name}`}>
          {hero.name} <span>{hero.role}</span>
        </span>
      </h1>
      <div className={`actions ${s.actions}`}>
        <a className="button light" href="#contact">
          {contact.title}
        </a>
        <a className="button outline" href={phone.href}>
          <Icon name="phone" size={20} />
          {phone.label}
        </a>
      </div>
      <Credentials />
    </Split>
  );
}
