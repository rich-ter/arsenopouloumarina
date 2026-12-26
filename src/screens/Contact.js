import Board from '@/components/Board';
import Contact from '@/components/Contact';
import Location from '@/components/Location';
import Questions from '@/components/Questions';
import StructuredData from '@/components/StructuredData';

export default function ContactScreen({ t }) {
  return (
    <main id="main">
      <Contact t={t} opening />
      <Location t={t} />
      <Questions t={t} />
      <Board t={t} />
      <StructuredData t={t} page="contact" />
    </main>
  );
}
