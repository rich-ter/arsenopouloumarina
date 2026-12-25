/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // One "not found" page for both languages (src/app/global-not-found.js).
  experimental: { globalNotFound: true },
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [60, 75],
  },
  async headers() {
    // A custom domain on a Git branch is indexable by default. Keep every
    // non-production deployment out of search results so it can't compete with the live site.
    if (process.env.VERCEL_ENV === 'production') return [];
    return [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] }];
  },
};

module.exports = nextConfig;
