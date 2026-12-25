import Image from 'next/image';
import board from '@/images/marina-arsenopoulou-mediation.jpg';
import s from './Board.module.css';

// Marina at the whiteboard, edge to edge. Used on every page. The word "Mediation" is written as the photo comes into view:
// a patch of clean board lies over it and is taken away from left to right.
export default function Board({ t }) {
  return (
    <div className={s.photo} data-reveal="" data-share="0.6">
      <div className={s.frame}>
        <Image src={board} alt={t.mediation.imageAlt} placeholder="blur" sizes="(min-width: 64rem) 100vw, 110vw" />
        <span className={s.blank} aria-hidden="true" />
      </div>
    </div>
  );
}
