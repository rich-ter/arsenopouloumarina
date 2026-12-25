import { contact, hero, meta, services, training } from '@/content/site';

const { url } = meta;
const telephone = contact.phones.map(({ href }) => href.replace('tel:', ''));

// The same facts as on the page, in the form search engines read (schema.org).
const data = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${url}/#website`, url, name: meta.siteName, inLanguage: 'el' },
    {
      '@type': 'LegalService',
      '@id': `${url}/#office`,
      url,
      name: `${hero.title} – ${hero.name}`,
      alternateName: ['Μαρίνα Αρσενοπούλου', 'Marina Arsenopoulou'],
      description: hero.role,
      image: `${url}/opengraph-image.jpg`,
      telephone,
      email: contact.email,
      hasMap: contact.mapHref,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Ίωνος Δραγούμη 6',
        addressLocality: 'Λάρισα',
        postalCode: '41222',
        addressCountry: 'GR',
      },
      areaServed: { '@type': 'City', name: 'Λάρισα' },
      founder: { '@id': `${url}/#marina` },
      makesOffer: [...services.items, training].map(({ title }) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: title },
      })),
    },
    {
      '@type': 'Person',
      '@id': `${url}/#marina`,
      url: `${url}/diamesolavitria`,
      name: hero.name,
      alternateName: 'Marina Arsenopoulou',
      jobTitle: ['Διαμεσολαβήτρια', 'Δικηγόρος'],
      description: hero.credentials.join('. '),
      worksFor: { '@id': `${url}/#office` },
      memberOf: { '@type': 'Organization', name: 'Δικηγορικός Σύλλογος Λάρισας' },
      alumniOf: ['Αριστοτέλειο Πανεπιστήμιο Θεσσαλονίκης', 'Katholieke Universiteit Leuven'].map((name) => ({
        '@type': 'CollegeOrUniversity',
        name,
      })),
    },
  ],
};

export default function StructuredData() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
