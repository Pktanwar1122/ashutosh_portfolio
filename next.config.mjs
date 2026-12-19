/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  images: {
    // serve modern formats at the size each screen needs (vercel image optimization)
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 828, 1080, 1440, 1920, 2400],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  // pages from the previous design
  async redirects() {
    return [
      { source: '/about/', destination: '/profile/', permanent: true },
      { source: '/works/', destination: '/', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        // video loops and posters never change name without changing content
        source: '/media/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
};

export default nextConfig;
