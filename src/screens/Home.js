import Contact from '@/components/Contact';
import Expertise from '@/components/Expertise';
import Figures from '@/components/Figures';
import Hero from '@/components/Hero';
import Mediation from '@/components/Mediation';
import StructuredData from '@/components/StructuredData';
import WhyUs from '@/components/WhyUs';

export default function Home({ t }) {
  return (
    <main id="main">
      <Hero t={t} />
      <Figures t={t} />
      <Expertise t={t} />
      <Mediation t={t} />
      <WhyUs t={t} />
      <Contact t={t} />
      <StructuredData t={t} page="home" />
    </main>
  );
}
