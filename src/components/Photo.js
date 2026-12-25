import Image from 'next/image';
import s from './Photo.module.css';

export default function Photo({ className = '', focus, alt, ...image }) {
  return (
    <div className={`uncover ${s.photo} ${className}`} data-reveal="">
      <Image placeholder="blur" {...image} alt={alt} style={{ objectPosition: focus }} />
    </div>
  );
}
