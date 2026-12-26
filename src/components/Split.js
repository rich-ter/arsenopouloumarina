import Image from 'next/image';
import Seal from './Seal';
import s from './Split.module.css';

// Text on one side, a photo on the other. In navy it opens a page; in white it closes the home page. On a phone the photo is
// on top, or the text with `textFirst`. The order is that of the document, not of the styles: a photo that arrives first
// and is then pushed down makes the page jump.
export default function Split({ photo, tone = 'navy', textFirst, className = '', children, ...rest }) {
  const { focus, alt, ...image } = photo;
  const opening = tone === 'navy';
  const text = (
    <div className={s.text}>
      {opening && <Seal className={s.seal} />}
      <div className={s.body}>{children}</div>
    </div>
  );
  return (
    <section className={`${s.split} ${s[tone]} ${opening ? 'intro' : ''} ${className}`} {...rest}>
      {textFirst && text}
      <div className={`uncover ${s.photo}`} data-reveal={opening ? undefined : ''}>
        <Image sizes="(min-width: 64rem) 48vw, 100vw" {...image} alt={alt} style={{ objectPosition: focus }} />
      </div>
      {!textFirst && text}
    </section>
  );
}
