import Board from '@/components/Board';
import Office from '@/components/Office';
import Profile from '@/components/Profile';
import StructuredData from '@/components/StructuredData';
import { pages } from '@/content/site';
import { metadataFor } from '@/lib/seo';

export const metadata = metadataFor(pages.practitioner);

export default function Page() {
  return (
    <main id="main">
      <Profile />
      <Board />
      <Office />
      <StructuredData page={pages.practitioner} />
    </main>
  );
}
