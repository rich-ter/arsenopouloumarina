import { drawing } from '@/lib/map';

export const dynamic = 'force-static';

export const GET = async () =>
  new Response(await drawing(), {
    headers: { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'public, max-age=0, must-revalidate' },
  });
