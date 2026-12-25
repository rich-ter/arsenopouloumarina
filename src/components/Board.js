import Image from 'next/image';
import { mediation } from '@/content/site';
import board from '@/images/marina-arsenopoulou-mediation.jpg';
import s from './Board.module.css';

// Marina at the whiteboard with "Mediation" written on it, edge to edge. Used on every page.
export default function Board() {
  return (
    <div className={s.photo}>
      <Image src={board} alt={mediation.imageAlt} placeholder="blur" sizes="100vw" />
    </div>
  );
}
