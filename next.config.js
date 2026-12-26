/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // One "not found" page for both languages (src/app/global-not-found.js).
  experimental: { globalNotFound: true },
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [60, 75],
  },
  // The project's own vercel.app address shows the same site. One address for everyone, so that search engines don't have to
  // choose between the two.
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'arsenopouloumarina.vercel.app' }],
        destination: 'https://www.arsenopouloumarina.com/:path*',
        permanent: true,
      },
    ];
  },
  async headers() {
    // A custom domain on a Git branch is indexable by default. Keep every
    // non-production deployment out of search results so it can't compete with the live site.
    if (process.env.VERCEL_ENV === 'production') return [];
    return [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] }];
  },
};

module.exports = nextConfig;
