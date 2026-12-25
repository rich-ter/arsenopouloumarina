import Count from './Count';
import s from './Figures.module.css';

export default function Figures({ t }) {
  return (
    <dl className={s.figures}>
      {t.whyUs.figures.map(({ value, label }) => (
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
