import localFont from 'next/font/local';
import { meta, search } from '@/content/site';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import StructuredData from '@/components/StructuredData';
import './globals.css';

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

// The share image is served by the deployment itself, so a preview link shows its card too.
const { VERCEL_ENV, VERCEL_BRANCH_URL } = process.env;
const origin = VERCEL_ENV === 'preview' && VERCEL_BRANCH_URL ? `https://${VERCEL_BRANCH_URL}` : meta.url;

export const metadata = {
  metadataBase: new URL(origin),
  title: search.home.title,
  description: search.home.description,
  openGraph: { type: 'website', locale: 'el_GR', siteName: meta.siteName },
};

export const viewport = { viewportFit: 'cover', themeColor: '#ffffff' };

export default function RootLayout({ children }) {
  return (
    <html lang="el" data-scroll-behavior="smooth" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a className="skip" href="#main">
          Μετάβαση στο περιεχόμενο
        </a>
        <Header />
        {children}
        <Contact />
        <Footer />
        <StructuredData />
      </body>
    </html>
  );
}
