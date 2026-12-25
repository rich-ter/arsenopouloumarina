import Board from '@/components/Board';
import Services from '@/components/Services';
import ServicesHero from '@/components/ServicesHero';
import Training from '@/components/Training';
import { meta, pages, search } from '@/content/site';

const { href } = pages[1];

export const metadata = {
  ...search.services,
  alternates: { canonical: meta.url + href },
};

export default function Page() {
  return (
    <main id="main">
      <ServicesHero />
      <Services />
      <Board />
      <Training />
    </main>
  );
}
