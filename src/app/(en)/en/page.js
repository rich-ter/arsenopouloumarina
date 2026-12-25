import t from '@/content/en';
import { metadataFor } from '@/lib/seo';
import Home from '@/screens/Home';

export const metadata = metadataFor(t, 'home');

export default function Page() {
  return <Home t={t} />;
}
