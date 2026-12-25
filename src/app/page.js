import Doors from '@/components/Doors';
import Hero from '@/components/Hero';
import Mediation from '@/components/Mediation';
import WhyUs from '@/components/WhyUs';
import { meta } from '@/content/site';

export const metadata = { alternates: { canonical: meta.url } };

export const viewport = { themeColor: '#0b3b2e' };

export default function Home() {
  return (
    <main id="main" data-pair="home">
      <Hero />
      <Mediation />
      <WhyUs />
      <Doors />
    </main>
  );
}
