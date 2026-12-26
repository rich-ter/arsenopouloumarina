import t from '@/content/en';
import { metadataFor } from '@/lib/seo';
import Contact from '@/screens/Contact';

export const metadata = metadataFor(t, 'contact');

export default function Page() {
  return <Contact t={t} />;
}
