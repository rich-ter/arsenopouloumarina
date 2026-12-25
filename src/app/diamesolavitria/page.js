import Board from '@/components/Board';
import Office from '@/components/Office';
import Profile from '@/components/Profile';
import { meta, pages, search } from '@/content/site';

const { href } = pages[2];

export const metadata = {
  ...search.practitioner,
  alternates: { canonical: meta.url + href },
};

export default function Page() {
  return (
    <main id="main">
      <Profile />
      <Board />
      <Office />
    </main>
  );
}
