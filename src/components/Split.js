import Image from 'next/image';
import Seal from './Seal';
import s from './Split.module.css';

// Text on one side, a photo on the other. Opens every page, and closes it with the contact details.
export default function Split({ photo, tone = 'navy', className = '', children, ...rest }) {
  const { focus, alt, ...image } = photo;
  const opening = tone === 'navy';
  return (
    <section className={`${s.split} ${s[tone]} ${opening ? 'intro' : ''} ${className}`} {...rest}>
      <div className={`uncover ${s.photo}`} data-reveal={opening ? undefined : ''}>
        <Image sizes="(min-width: 64rem) 48vw, 100vw" {...image} alt={alt} style={{ objectPosition: focus }} />
      </div>
      <div className={s.text}>
        {opening && <Seal className={s.seal} />}
        <div className={s.body}>{children}</div>
      </div>
    </section>
  );
}
