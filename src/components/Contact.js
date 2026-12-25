import { contact } from '@/content/site';
import Field from './Field';
import Heading from './Heading';
import s from './Contact.module.css';

export default function Contact() {
  return (
    <Field as="section" id="contact" className={s.contact} aria-labelledby="contact-title">
      <span className={`shape ${s.left}`} aria-hidden="true" />
      <span className={`shape ${s.right}`} aria-hidden="true" />

      <p className="kicker flip">{contact.kicker}</p>
      <Heading id="contact-title" lines={contact.title} />

      <dl>
        <div>
          <dt className="flip">{contact.phonesLabel}</dt>
          {contact.phones.map(({ label, href }) => (
            <dd key={href} className={`flip ${s.phone}`}>
              <a href={href}>{label}</a>
            </dd>
          ))}
        </div>
        <div>
          <dt className="flip">{contact.emailLabel}</dt>
          <dd className="flip">
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </dd>
        </div>
        <div>
          <dt className="flip">{contact.addressLabel}</dt>
          <dd className="flip">
            <a href={contact.mapHref} target="_blank" rel="noopener">
              {contact.address}
            </a>
          </dd>
        </div>
      </dl>
    </Field>
  );
}
