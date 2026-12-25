import { schemaFor } from '@/lib/seo';

export default function StructuredData({ page }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFor(page)) }} />;
}
