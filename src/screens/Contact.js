import Board from '@/components/Board';
import Contact from '@/components/Contact';
import Questions from '@/components/Questions';
import StructuredData from '@/components/StructuredData';

export default function ContactScreen({ t }) {
  return (
    <main id="main">
      <Contact t={t} opening />
      <Questions t={t} />
      <Board t={t} />
      <StructuredData t={t} page="contact" />
    </main>
  );
}
