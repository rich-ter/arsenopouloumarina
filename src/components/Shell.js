import localFont from 'next/font/local';
import { languages } from '@/content';
import { reach } from '@/content/shared';
import '@/app/globals.css';
import Contact from './Contact';
import Footer from './Footer';
import Header from './Header';
import Motion from './Motion';

const serif = localFont({
  src: '../fonts/literata.woff2',
  weight: '400',
  variable: '--font-serif',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
});
const sans = localFont({
  src: '../fonts/source-sans.woff2',
  weight: '400 600',
  variable: '--font-sans',
  display: 'swap',
});

// Runs before the page is drawn: after a change of language the opening sequence is left out.
const kept = `try{if(sessionStorage.kept){delete sessionStorage.kept;document.documentElement.dataset.kept=''}}catch{}`;

const hrefs = (pages) => Object.fromEntries(Object.entries(pages).map(([key, { href }]) => [key, href]));

// What surrounds every page, in the given language. Each language has its own copy of this, so that <html lang> is right.
export default function Shell({ t, children }) {
  return (
    <html
      lang={t.lang}
      data-scroll-behavior="smooth"
      className={`${serif.variable} ${sans.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: kept }} />
        <a className="skip" href="#main">
          {t.labels.skip}
        </a>
        <Header
          lang={t.lang}
          languages={languages.map(({ lang, short, language, pages }) => ({
            lang,
            short,
            language,
            hrefs: hrefs(pages),
          }))}
          name={t.hero.name}
          links={[t.pages.services, t.pages.practitioner].map(({ href, label }) => ({ href, label }))}
          home={t.pages.home.href}
          contact={t.contact.title}
          reach={reach}
          menu={t.menu}
          labels={t.labels}
        />
        {children}
        <Contact t={t} />
        <Footer t={t} />
        <Motion />
      </body>
    </html>
  );
}
