import { reach } from '@/content/shared';
import room from '@/images/grafeio-diamesolavisis-larisa.jpg';
import Split from './Split';
import s from './Contact.module.css';

// How to reach her, in full. It closes the home page and, with `opening`, opens the contact page. Every other page has the
// details in the footer.
export default function Contact({ t: { contact, hero }, opening }) {
  const Title = opening ? 'h1' : 'h2';
  return (
    <Split
      id="contact"
      tone={opening ? 'navy' : 'white'}
      textFirst
      className={`${s.contact} ${opening ? s.opening : ''}`}
      photo={{
        src: room,
        alt: contact.imageAlt,
        focus: '38% 100%',
        placeholder: 'blur',
        ...(opening && { preload: true, fetchPriority: 'high' }),
      }}
      aria-labelledby="contact-title"
    >
      <p className={`kicker ${opening ? 'ink' : ''}`}>{contact.kicker}</p>
      <Title id="contact-title" className="ink" data-reveal="">
        {contact.title}
        {opening && (
          <>
            {' '}
            <span className="under">
              {hero.name} <span>{hero.role}</span>
            </span>
          </>
        )}
      </Title>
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
