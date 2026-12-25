import localFont from 'next/font/local';
import { meta } from '@/content/site';
import './globals.css';

// One typeface in two cuts: plain for reading, flared (as if chiselled) for headings.
const text = localFont({
  src: '../fonts/commissioner-text.woff2',
  weight: '400 600',
  variable: '--font-text',
  display: 'swap',
});
const display = localFont({
  src: '../fonts/commissioner-display.woff2',
  weight: '250 500',
  variable: '--font-display',
  display: 'swap',
});

// The share image is served by the deployment itself, so a preview link shows its card too.
const { VERCEL_ENV, VERCEL_BRANCH_URL } = process.env;
const origin = VERCEL_ENV === 'preview' && VERCEL_BRANCH_URL ? `https://${VERCEL_BRANCH_URL}` : meta.url;

export const metadata = {
  metadataBase: new URL(origin),
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.url },
  openGraph: {
    type: 'website',
    locale: 'el_GR',
    url: meta.url,
    title: meta.title,
    description: meta.description,
  },
};

export const viewport = {
  themeColor: '#4b4642',
};

export default function RootLayout({ children }) {
  return (
    <html lang="el" className={`${text.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
