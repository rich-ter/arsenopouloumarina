import t from '@/content/en';
import { metadataFor } from '@/lib/seo';
import Practitioner from '@/screens/Practitioner';

export const metadata = metadataFor(t, 'practitioner');

export default function Page() {
  return <Practitioner t={t} />;
}
