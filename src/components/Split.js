import Image from 'next/image';
import Seal from './Seal';
import s from './Split.module.css';

// Text on one side, a photo on the other. Opens every page, and closes it with the contact details.
export default function Split({ as: Tag = 'section', photo, tone = 'navy', className = '', children, ...rest }) {
  const { focus, alt, ...image } = photo;
  return (
    <Tag className={`${s.split} ${s[tone]} ${className}`} {...rest}>
      <div className={s.photo}>
        <Image sizes="(min-width: 64rem) 48vw, 100vw" {...image} alt={alt} style={{ objectPosition: focus }} />
      </div>
      <div className={s.text}>
        {tone === 'navy' && <Seal className={s.seal} />}
        <div className={s.body}>{children}</div>
      </div>
    </Tag>
  );
}
