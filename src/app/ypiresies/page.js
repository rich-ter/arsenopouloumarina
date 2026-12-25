import Board from '@/components/Board';
import Services from '@/components/Services';
import ServicesHero from '@/components/ServicesHero';
import StructuredData from '@/components/StructuredData';
import Training from '@/components/Training';
import { pages } from '@/content/site';
import { metadataFor } from '@/lib/seo';

export const metadata = metadataFor(pages.services);

export default function Page() {
  return (
    <main id="main">
      <ServicesHero />
      <Services />
      <Board />
      <Training />
      <StructuredData page={pages.services} />
    </main>
  );
}
