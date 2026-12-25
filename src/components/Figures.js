import { whyUs } from '@/content/site';
import Count from './Count';
import s from './Figures.module.css';

export default function Figures() {
  return (
    <dl className={s.figures}>
      {whyUs.figures.map(({ value, label }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            <Count value={value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
