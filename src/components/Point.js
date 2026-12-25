import s from './Point.module.css';

// One paragraph whose opening words double as its headline.
export default function Point({ open, rest, list }) {
  return (
    <div className={s.point}>
      <p>
        <strong>{open}</strong> {rest}
      </p>
      {list && (
        <ul>
          {list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
