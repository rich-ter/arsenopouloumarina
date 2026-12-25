import s from './Seal.module.css';

// Fine engraved line work, like the rosettes on certificates and official papers. The three rings turn very slowly
// against each other.
export default function Seal({ className = '' }) {
  return (
    <span className={`${s.seal} ${className}`} aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}
