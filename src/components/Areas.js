import Link from 'next/link';
import { services, training } from '@/content/site';
import Icon from './Icon';
import s from './Areas.module.css';

// The practice areas as a list of links. `dark` is for use on navy.
export default function Areas({ dark = false, page = '' }) {
  const areas = [
    ...services.items.map(({ title }, i) => ({ href: `${page}#service-${i + 1}`, label: title })),
    { href: `${page}#mediationtraining`, label: training.title },
  ];
  return (
    <ul className={`${s.areas} ${dark ? s.dark : ''}`}>
      {areas.map(({ href, label }) => (
        <li key={href}>
          <Link href={href}>
            {label}
            <Icon name="next" size={22} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
