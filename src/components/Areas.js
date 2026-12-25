import Link from 'next/link';
import Icon from './Icon';
import s from './Areas.module.css';

// The practice areas as a list of links. `dark` is for use on navy.
export default function Areas({ t: { services, training }, dark = false, page = '' }) {
  const areas = [
    ...services.items.map(({ title }, i) => ({ href: `${page}#service-${i + 1}`, label: title })),
    { href: `${page}#mediationtraining`, label: training.title },
  ];
  return (
    <ul className={`${s.areas} ${dark ? s.dark : ''}`}>
      {areas.map(({ href, label }, i) => (
        <li
          key={href}
          className={i < areas.length - 1 ? 'rule' : 'rule last'}
          data-reveal={dark ? undefined : ''}
          style={{ '--wait': `${(dark ? 0.4 : 0) + i * 0.07}s` }}
        >
          <Link href={href} className="ink">
            <span>{label}</span>
            <Icon name="next" size={22} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
