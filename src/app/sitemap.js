import { languages, versions } from '@/content';
import { full, photos } from '@/lib/seo';

// The date is that of the build, so it moves when a new version of the site goes out.
export default function sitemap() {
  return languages.flatMap(({ pages }) =>
    Object.entries(pages).map(([key, { href }]) => ({
      url: full(href),
      lastModified: new Date(),
      alternates: { languages: Object.fromEntries(versions(key).map((v) => [v.lang, full(v.href)])) },
      images: photos(key),
    })),
  );
}
