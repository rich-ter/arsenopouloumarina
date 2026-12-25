import { reach } from '@/content/shared';
import room from '@/images/grafeio-diamesolavisis-larisa.jpg';
import Split from './Split';
import s from './Contact.module.css';

export default function Contact({ t: { contact } }) {
  const { kicker, title, imageAlt } = contact;
  return (
    <Split
      id="contact"
      tone="white"
      className={s.contact}
      photo={{ src: room, alt: imageAlt, focus: '38% 100%', placeholder: 'blur' }}
      aria-labelledby="contact-title"
    >
      <p className="kicker">{kicker}</p>
      <h2 id="contact-title" className="ink" data-reveal="">
        {title}
      </h2>
      <dl>
        <div className="rule" data-reveal="">
          <dt>{contact.phonesLabel}</dt>
          {reach.phones.map(({ label, href }) => (
            <dd key={href} className="ink">
              <a href={href}>{label}</a>
            </dd>
          ))}
        </div>
        <div className="rule" data-reveal="">
          <dt>{contact.emailLabel}</dt>
          <dd className={`ink ${s.small}`}>
            <a href={`mailto:${reach.email}`}>{reach.email}</a>
          </dd>
        </div>
        <div className="rule" data-reveal="">
          <dt>{contact.addressLabel}</dt>
          <dd className={`ink ${s.small}`}>
            <a href={reach.mapHref} target="_blank" rel="noopener">
              {contact.address}
            </a>
          </dd>
        </div>
      </dl>
    </Split>
  );
}
