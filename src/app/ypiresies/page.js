import Services from '@/components/Services';
import Training from '@/components/Training';
import { meta, pages, services, training } from '@/content/site';

const { href, label } = pages[1];

export const metadata = {
  title: label,
  description: `${[...services.items.map((item) => item.title), training.title.join(' ')].join('. ')}.`,
  alternates: { canonical: meta.url + href },
};

export const viewport = { themeColor: '#002c57' };

export default function Page() {
  return (
    <main id="main" data-pair="services">
      <Services />
      <Training />
    </main>
  );
}
