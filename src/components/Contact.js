import { contact } from '@/content/site';
import room from '@/images/grafeio-diamesolavisis-larisa.jpg';
import Split from './Split';
import s from './Contact.module.css';

export default function Contact() {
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
      <h2 id="contact-title">{title}</h2>
      <dl>
        <div>
          <dt>{contact.phonesLabel}</dt>
          {contact.phones.map(({ label, href }) => (
            <dd key={href}>
              <a href={href}>{label}</a>
            </dd>
          ))}
        </div>
        <div>
          <dt>{contact.emailLabel}</dt>
          <dd className={s.small}>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </dd>
        </div>
        <div>
          <dt>{contact.addressLabel}</dt>
          <dd className={s.small}>
            <a href={contact.mapHref} target="_blank" rel="noopener">
              {contact.address}
            </a>
          </dd>
        </div>
      </dl>
    </Split>
  );
}
