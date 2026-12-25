import Expertise from '@/components/Expertise';
import Figures from '@/components/Figures';
import Hero from '@/components/Hero';
import Mediation from '@/components/Mediation';
import WhyUs from '@/components/WhyUs';
import { meta } from '@/content/site';

export const metadata = { alternates: { canonical: meta.url } };

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Figures />
      <Expertise />
      <Mediation />
      <WhyUs />
    </main>
  );
}
