import Shell from '@/components/Shell';
import { languages } from '@/content';
import el from '@/content/el';
import { layoutMetadata } from '@/lib/seo';
import Link from 'next/link';

export const metadata = { ...layoutMetadata(el), title: languages.map(({ notFound }) => notFound.title).join(' | ') };
export const viewport = { viewportFit: 'cover', themeColor: '#ffffff' };

// For any address without a page. It is one ready-made page for the whole site, so it speaks both languages.
export default function GlobalNotFound() {
  return (
    <Shell t={el}>
      <main id="main" className="missing">
        {languages.map(({ lang, notFound, pages }, i) => {
          const Title = i ? 'h2' : 'h1';
          return (
            <section key={lang} lang={lang}>
              <Title>{notFound.title}</Title>
              <p>{notFound.text}</p>
              <p className="actions">
                {[pages.home, pages.services].map(({ href, label }, k) => (
                  <Link key={href} className={`button ${k ? 'outline' : 'light'}`} href={href}>
                    {label}
                  </Link>
                ))}
              </p>
            </section>
          );
        })}
      </main>
    </Shell>
  );
}
