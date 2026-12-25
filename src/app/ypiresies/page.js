import Services from '@/components/Services';
import ServicesHero from '@/components/ServicesHero';
import Training from '@/components/Training';
import { meta, pages, services, training } from '@/content/site';

const { href, label } = pages[1];

export const metadata = {
  title: label,
  description: `${[...services.items.map(({ title }) => title), training.title].join('. ')}.`,
  alternates: { canonical: meta.url + href },
};

export default function Page() {
  return (
    <main id="main">
      <ServicesHero />
      <Services />
      <Training />
    </main>
  );
}
