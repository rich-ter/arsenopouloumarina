import { contact, hero, meta, pages, services, training } from '@/content/site';
import office from '@/images/grafeio-diamesolavisis-larisa.jpg';
import marina from '@/images/marina-arsenopoulou-diamesolavitria-larisa.jpg';
import portrait from '@/images/marina-arsenopoulou-dikigoros-larisa.jpg';
import board from '@/images/marina-arsenopoulou-mediation.jpg';
import library from '@/images/grafeio-diamesolavisis-larisa-vivliothiki.jpg';

const { home, services: servicesPage, practitioner } = pages;
const { latinName, profiles, siteName, url } = meta;
const larisa = { '@type': 'City', name: 'Λάρισα' };

export const address = ({ href }) => (href === home.href ? url : url + href);

// The photos of each page, the main one first. For the sitemap and the structured data.
export const photos = (page) =>
  ({
    [home.href]: [marina, board],
    [servicesPage.href]: [library, board],
    [practitioner.href]: [portrait, board, office],
  })[page.href].map(({ src }) => url + src);

export const metadataFor = (page) => ({
  title: page.title,
  description: page.description,
  alternates: { canonical: address(page) },
});

const ref = (name) => ({ '@id': `${url}/#${name}` });
const credential = (name, organization) => ({
  '@type': 'EducationalOccupationalCredential',
  name,
  recognizedBy: { '@type': 'Organization', name: organization },
});

// The same facts as on the page, in the form search engines read (schema.org).
export const schemaFor = (page) => {
  const own = address(page);
  const isProfile = page === practitioner;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        ...ref('website'),
        url,
        name: hero.name,
        alternateName: [siteName, hero.title, latinName],
        inLanguage: 'el',
        publisher: ref('office'),
      },
      {
        '@type': isProfile ? 'ProfilePage' : 'WebPage',
        '@id': `${own}#webpage`,
        url: own,
        name: page.title,
        description: page.description,
        inLanguage: 'el',
        isPartOf: ref('website'),
        primaryImageOfPage: { '@type': 'ImageObject', url: photos(page)[0] },
        ...(isProfile ? { mainEntity: ref('marina') } : { about: [ref('office'), ref('marina')] }),
      },
      ...(page === home
        ? []
        : [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [home, page].map((step, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: step.label,
                item: address(step),
              })),
            },
          ]),
      {
        '@type': 'LegalService',
        ...ref('office'),
        url,
        name: `${hero.name} – ${hero.title}`,
        alternateName: [hero.name, latinName],
        description: `${hero.role}. ${services.intro}.`,
        image: [marina, office, library].map(({ src }) => url + src),
        telephone: contact.phones.map(({ href }) => href.replace('tel:', '')),
        email: contact.email,
        hasMap: contact.mapHref,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Ίωνος Δραγούμη 6',
          addressLocality: 'Λάρισα',
          postalCode: '41222',
          addressCountry: 'GR',
        },
        areaServed: larisa,
        founder: ref('marina'),
        makesOffer: [...services.items, training].map(({ title }, i, all) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: title,
            areaServed: larisa,
            url: `${address(servicesPage)}#${i === all.length - 1 ? 'mediationtraining' : `service-${i + 1}`}`,
          },
        })),
      },
      {
        '@type': 'Person',
        ...ref('marina'),
        url: address(practitioner),
        name: hero.name,
        alternateName: latinName,
        jobTitle: ['Διαμεσολαβήτρια', 'Δικηγόρος', 'Εκπαιδεύτρια Διαμεσολαβητών'],
        description: `${hero.credentials.join('. ')}.`,
        image: url + portrait.src,
        sameAs: profiles,
        worksFor: ref('office'),
        workLocation: { '@type': 'Place', name: 'Λάρισα' },
        memberOf: { '@type': 'Organization', name: 'Δικηγορικός Σύλλογος Λάρισας' },
        alumniOf: ['Αριστοτέλειο Πανεπιστήμιο Θεσσαλονίκης', 'Katholieke Universiteit Leuven'].map((name) => ({
          '@type': 'CollegeOrUniversity',
          name,
        })),
        hasCredential: [
          credential('Διαπιστευμένη Διαμεσολαβήτρια', 'Υπουργείο Δικαιοσύνης'),
          credential('CEDR Accredited Mediator', 'Centre for Effective Dispute Resolution (CEDR)'),
          credential('ADRg Accredited Workplace Mediator', 'ADR Group'),
        ],
        knowsAbout: [...services.items, training].map(({ title }) => title),
      },
    ],
  };
};
