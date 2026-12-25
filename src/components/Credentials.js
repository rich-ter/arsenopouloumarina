import s from './Credentials.module.css';

export default function Credentials({ t }) {
  return (
    <ul className={`rule ${s.credentials}`} style={{ '--wait': '0.5s' }}>
      {t.hero.credentials.map((line, i) => (
        <li key={line} className="rule" style={{ '--wait': `${0.5 + i * 0.12}s` }}>
          <span className="ink">{line}</span>
        </li>
      ))}
    </ul>
  );
}
