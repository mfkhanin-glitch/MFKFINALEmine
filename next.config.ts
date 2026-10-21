import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  distDir: process.env.MFK_BUILD_DIR || '.next',
  /* config options here */
  compress: true,
  poweredByHeader: false,
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    qualities: [75, 85, 90, 95, 100],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [384, 480, 640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        port: '',
        pathname: '/**',
      },
    ],
  },
  async headers() {
    return ['/admin/:path*', '/api/:path*'].map(source => ({
      source,
      headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
    }));
  },
  async redirects() {
    return [
      { source: '/couture/bridal-lehenga', destination: '/couture', permanent: true },
      { source: '/formals/business-suits', destination: '/formals/suits', permanent: true },
      {
        source: '/reviews',
        destination: '/mfkhan-international-reviews',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
