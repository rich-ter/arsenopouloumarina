import Expertise from '@/components/Expertise';
import Figures from '@/components/Figures';
import Hero from '@/components/Hero';
import Mediation from '@/components/Mediation';
import StructuredData from '@/components/StructuredData';
import WhyUs from '@/components/WhyUs';
import { pages } from '@/content/site';
import { metadataFor } from '@/lib/seo';

export const metadata = metadataFor(pages.home);

export default function Page() {
  return (
    <main id="main">
      <Hero />
      <Figures />
      <Expertise />
      <Mediation />
      <WhyUs />
      <StructuredData page={pages.home} />
    </main>
  );
}
