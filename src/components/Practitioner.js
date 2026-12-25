import Image from 'next/image';
import { practitioner } from '@/content/site';
import still from '@/images/desk.jpg';
import room from '@/images/marina-room.jpg';
import Field from './Field';
import Heading from './Heading';
import Point from './Point';
import Top from './Top';
import s from './Practitioner.module.css';

export default function Practitioner() {
  const { kicker, title, points, imageAlt, deskAlt } = practitioner;
  const photo = { src: room, sizes: '(min-width: 60rem) 38vw, 78vw', preload: true, fetchPriority: 'high' };
  return (
    <>
      <Field as="section" className={s.hero} aria-labelledby="practitioner">
        {[0, 1, 2, 3].map((i) => (
          <svg
            key={i}
            className={`shape ${s.leaf}`}
            style={{ '--from': `${i * 90 + 12}deg` }}
            viewBox="0 0 100 100"
            aria-hidden="true"
          >
            <path d="M0 100A100 100 0 0 1 100 0A100 100 0 0 1 0 100Z" />
          </svg>
        ))}
        <Top />
        <p className={`kicker flip ${s.kicker}`}>{kicker}</p>
        <Heading as="h1" id="practitioner" lines={title} className={s.name} />
        <div className={s.photo}>
          <Image {...photo} alt={imageAlt} />
          <Image {...photo} alt="" />
        </div>
      </Field>

      <div className={s.tiles}>
        {points.slice(0, 3).map((point) => (
          <div key={point.open}>
            <Point {...point} />
          </div>
        ))}
        <Image src={still} alt={deskAlt} placeholder="blur" sizes="(min-width: 60rem) 50vw, 100vw" />
        {points.slice(3).map((point) => (
          <div key={point.open}>
            <Point {...point} />
          </div>
        ))}
      </div>
    </>
  );
}
