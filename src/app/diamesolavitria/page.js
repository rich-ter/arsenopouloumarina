import Office from '@/components/Office';
import Profile from '@/components/Profile';
import { hero, meta, pages, practitioner } from '@/content/site';

const { href, label } = pages[2];

export const metadata = {
  title: label,
  description: `${practitioner.title}. ${hero.credentials.join('. ')}.`,
  alternates: { canonical: meta.url + href },
};

export default function Page() {
  return (
    <main id="main">
      <Profile />
      <Office />
    </main>
  );
}
