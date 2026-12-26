import { languages, versions } from '@/content';
import { profiles, reach, url } from '@/content/shared';
import office from '@/images/grafeio-diamesolavisis-larisa.jpg';
import marina from '@/images/marina-arsenopoulou-diamesolavitria-larisa.jpg';
import portrait from '@/images/marina-arsenopoulou-dikigoros-larisa.jpg';
import board from '@/images/marina-arsenopoulou-mediation.jpg';
import library from '@/images/grafeio-diamesolavisis-larisa-vivliothiki.jpg';
import meetings from '@/images/grafeio-diamesolavisis-larisa-synantiseis.jpg';
import reading from '@/images/marina-arsenopoulou-ekpaidefsi-diamesolaviton.jpg';

export const full = (href) => (href === '/' ? url : url + href);

// The photos of each page, the main one first. For the sitemap and the structured data.
const shown = {
  home: [marina, board, office],
  services: [library, board, reading],
  practitioner: [portrait, board, meetings],
  contact: [office, board],
};
export const photos = (key) => shown[key].map(({ src }) => url + src);

// The share image is served by the deployment itself, so a preview link shows its card too.
const { VERCEL_ENV, VERCEL_BRANCH_URL } = process.env;
const origin = VERCEL_ENV === 'preview' && VERCEL_BRANCH_URL ? `https://${VERCEL_BRANCH_URL}` : url;

export const layoutMetadata = ({ lang, locale, pages, siteName }) => ({
  metadataBase: new URL(origin),
  title: pages.home.title,
  description: pages.home.description,
  robots: { 'max-image-preview': 'large' },
  openGraph: {
    type: 'website',
    locale,
    alternateLocale: languages.filter((other) => other.lang !== lang).map((other) => other.locale),
    siteName,
  },
});

// Each page names its counterpart in the other language, so Google shows people the one they read. Greek is the default.
export const metadataFor = ({ pages }, key) => {
  const { title, description, href } = pages[key];
  const links = Object.fromEntries(versions(key).map((v) => [v.lang, full(v.href)]));
  return {
    title,
    description,
    alternates: { canonical: full(href), languages: { ...links, 'x-default': links.el } },
  };
};

const ref = (name) => ({ '@id': `${url}/#${name}` });
const cedr = 'Centre for Effective Dispute Resolution (CEDR)';
const credential = (name, organization) => ({
  '@type': 'EducationalOccupationalCredential',
  name,
  recognizedBy: { '@type': 'Organization', name: organization },
});

// What a page is, where that is more than a page.
const kinds = { practitioner: 'ProfilePage', contact: ['ContactPage', 'FAQPage'] };
const subject = {
  practitioner: () => ({ mainEntity: ref('marina') }),
  contact: ({ questions }) => ({
    about: [ref('office'), ref('marina')],
    mainEntity: questions.items.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  }),
};

// The same facts as on the page, in the form search engines read (schema.org).
export const schemaFor = (t, key) => {
  const { lang, siteName, pages, hero, services, training, schema } = t;
  const { title, description, href, label } = pages[key];
  const city = { '@type': 'City', name: schema.city };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        ...ref('website'),
        url,
        name: hero.name,
        alternateName: [siteName, hero.title, schema.otherName],
        inLanguage: languages.map((language) => language.lang),
        publisher: ref('office'),
      },
      {
        '@type': kinds[key] ?? 'WebPage',
        '@id': `${full(href)}#webpage`,
        url: full(href),
        name: title,
        description,
        inLanguage: lang,
        isPartOf: ref('website'),
        primaryImageOfPage: { '@type': 'ImageObject', url: photos(key)[0] },
        ...(subject[key]?.(t) ?? { about: [ref('office'), ref('marina')] }),
      },
      ...(key === 'home'
        ? []
        : [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [pages.home, { label, href }].map((step, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: step.label,
                item: full(step.href),
              })),
            },
          ]),
      {
        '@type': 'LegalService',
        ...ref('office'),
        url: full(pages.home.href),
        name: `${hero.name} – ${hero.title}`,
        alternateName: [hero.name, schema.otherName],
        description: `${hero.role}. ${services.intro}.`,
        image: [marina, office, library].map(({ src }) => url + src),
        telephone: reach.phones.map((phone) => phone.href.replace('tel:', '')),
        email: reach.email,
        hasMap: reach.mapHref,
        geo: { '@type': 'GeoCoordinates', ...reach.place },
        address: {
          '@type': 'PostalAddress',
          streetAddress: schema.street,
          addressLocality: schema.city,
          postalCode: reach.postalCode,
          addressCountry: 'GR',
        },
        areaServed: city,
        founder: ref('marina'),
        makesOffer: [...services.items, training].map((area, i, all) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: area.title,
            areaServed: city,
            url: `${full(pages.services.href)}#${i === all.length - 1 ? 'mediationtraining' : `service-${i + 1}`}`,
          },
        })),
      },
      {
        '@type': 'Person',
        ...ref('marina'),
        url: full(pages.practitioner.href),
        name: hero.name,
        alternateName: schema.otherName,
        jobTitle: schema.jobTitle,
        description: `${hero.credentials.join('. ')}.`,
        image: url + portrait.src,
        sameAs: profiles,
        worksFor: ref('office'),
        workLocation: { '@type': 'Place', name: schema.city },
        memberOf: { '@type': 'Organization', name: schema.barAssociation },
        alumniOf: schema.universities.map((name) => ({ '@type': 'CollegeOrUniversity', name })),
        hasCredential: [
          ...schema.accreditations.map((name) => credential(name, schema.ministry)),
          credential('CEDR Accredited Mediator', cedr),
          credential('CEDR Trainer', cedr),
          credential('ADRg Accredited Workplace Mediator', 'ADR Group'),
        ],
        knowsAbout: [...services.items, training].map((area) => area.title),
      },
    ],
  };
};
