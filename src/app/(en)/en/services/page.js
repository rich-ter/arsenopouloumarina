import t from '@/content/en';
import { metadataFor } from '@/lib/seo';
import Services from '@/screens/Services';

export const metadata = metadataFor(t, 'services');

export default function Page() {
  return <Services t={t} />;
}
