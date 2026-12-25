import { pages } from '@/content/site';
import { address, photos } from '@/lib/seo';

// The date is that of the build, so it moves when a new version of the site goes out.
export default function sitemap() {
  return Object.values(pages).map((page) => ({
    url: address(page),
    lastModified: new Date(),
    images: photos(page),
  }));
}
