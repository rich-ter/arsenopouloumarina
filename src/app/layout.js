import localFont from 'next/font/local';
import { meta } from '@/content/site';
import Contact from '@/components/Contact';
import Curtain from '@/components/Curtain';
import Dock from '@/components/Dock';
import Footer from '@/components/Footer';
import './globals.css';

const display = localFont({
  src: '../fonts/noto-serif-display.woff2',
  weight: '600',
  variable: '--font-display',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
});
const text = localFont({
  src: '../fonts/sofia-sans.woff2',
  weight: '400 600',
  variable: '--font-text',
  display: 'swap',
});

// The share image is served by the deployment itself, so a preview link shows its card too.
const { VERCEL_ENV, VERCEL_BRANCH_URL } = process.env;
const origin = VERCEL_ENV === 'preview' && VERCEL_BRANCH_URL ? `https://${VERCEL_BRANCH_URL}` : meta.url;

export const metadata = {
  metadataBase: new URL(origin),
  title: { default: meta.title, template: `%s | ${meta.title}` },
  description: meta.description,
  openGraph: { type: 'website', locale: 'el_GR', siteName: meta.title },
};

export const viewport = { viewportFit: 'cover' };

export default function RootLayout({ children }) {
  return (
    <html lang="el" data-scroll-behavior="smooth" className={`${display.variable} ${text.variable}`}>
      <body>
        <a className="skip" href="#main">
          Μετάβαση στο περιεχόμενο
        </a>
        <Dock />
        {children}
        <Contact />
        <Footer />
        <Curtain />
      </body>
    </html>
  );
}
