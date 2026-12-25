import Board from '@/components/Board';
import Office from '@/components/Office';
import Profile from '@/components/Profile';
import StructuredData from '@/components/StructuredData';

export default function Practitioner({ t }) {
  return (
    <main id="main">
      <Profile t={t} />
      <Board t={t} />
      <Office office={t.office} labels={t.labels} />
      <StructuredData t={t} page="practitioner" />
    </main>
  );
}
