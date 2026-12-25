import Shell from '@/components/Shell';
import t from '@/content/en';
import { layoutMetadata } from '@/lib/seo';

export const metadata = layoutMetadata(t);
export const viewport = { viewportFit: 'cover', themeColor: '#ffffff' };

export default function Layout({ children }) {
  return <Shell t={t}>{children}</Shell>;
}
