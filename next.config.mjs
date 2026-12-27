/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/noor-ul-quran',
        destination: 'https://www.noorullquran.com/',
        permanent: true,
      },
      {
        source: '/en/noor-ul-quran',
        destination: 'https://www.noorullquran.com/',
        permanent: true,
      },
      {
        source: '/fa/noor-ul-quran',
        destination: 'https://www.noorullquran.com/',
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  experimental: {
    serverActions: {
      allowedOrigins: ["192.168.1.5", "localhost:3000"],
    },
  },
  allowedDevOrigins: ["192.168.1.5", "localhost:3000"],
};

export default nextConfig;
