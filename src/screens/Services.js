import Board from '@/components/Board';
import Services from '@/components/Services';
import ServicesHero from '@/components/ServicesHero';
import StructuredData from '@/components/StructuredData';
import Training from '@/components/Training';

export default function ServicesScreen({ t }) {
  return (
    <main id="main">
      <ServicesHero t={t} />
      <Services t={t} />
      <Board t={t} />
      <Training t={t} />
      <StructuredData t={t} page="services" />
    </main>
  );
}
