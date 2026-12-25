import Image from 'next/image';
import { contact } from '@/content/site';
import desk from '@/images/desk.jpg';
import s from './Contact.module.css';

export default function Contact() {
  return (
    <section id="contact" className={s.contact} aria-labelledby="contact-title">
      <div className={s.text}>
        <p className="kicker">{contact.kicker}</p>
        <h2 id="contact-title" className="heading">
          {contact.title}
        </h2>

        <dl className={s.ways}>
          <div>
            <dt>{contact.phonesLabel}</dt>
            {contact.phones.map(({ label, href }) => (
              <dd key={href} className={s.phone}>
                <a href={href}>{label}</a>
              </dd>
            ))}
          </div>
          <div>
            <dt>{contact.emailLabel}</dt>
            <dd className={s.email}>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </dd>
          </div>
          <div>
            <dt>{contact.addressLabel}</dt>
            <dd>
              <a href={contact.mapHref} target="_blank" rel="noopener">
                {contact.address}
              </a>
            </dd>
          </div>
        </dl>
      </div>
      <div className={s.photo}>
        <Image src={desk} alt={contact.imageAlt} placeholder="blur" sizes="(min-width: 60rem) 43vw, 100vw" />
      </div>
    </section>
  );
}
