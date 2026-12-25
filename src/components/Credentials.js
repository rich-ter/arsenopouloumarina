import { hero } from '@/content/site';
import s from './Credentials.module.css';

export default function Credentials() {
  return (
    <ul className={s.credentials}>
      {hero.credentials.map((line) => (
        <li key={line}>{line}</li>
      ))}
    </ul>
  );
}
