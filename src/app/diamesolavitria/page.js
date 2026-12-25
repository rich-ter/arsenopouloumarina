import Office from '@/components/Office';
import Practitioner from '@/components/Practitioner';
import { hero, meta, pages, practitioner } from '@/content/site';

const { href, label } = pages[2];

export const metadata = {
  title: label,
  description: `${practitioner.title.join(' ')}. ${hero.credentials.join('. ')}.`,
  alternates: { canonical: meta.url + href },
};

export const viewport = { themeColor: '#3f1730' };

export default function Page() {
  return (
    <main id="main" data-pair="marina">
      <Practitioner />
      <Office />
    </main>
  );
}
