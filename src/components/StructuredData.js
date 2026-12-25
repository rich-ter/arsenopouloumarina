import { schemaFor } from '@/lib/seo';

export default function StructuredData({ t, page }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFor(t, page)) }} />;
}
