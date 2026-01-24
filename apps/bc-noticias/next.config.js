/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  transpilePackages: ['@bcnoticias/ui', '@bcnoticias/types'],
  images: {
    domains: ['localhost', 'bcnoticias.com.co', 'images.unsplash.com', 'i.pravatar.cc'],
  },
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000',
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  // Configuración para desarrollo más estable
  onDemandEntries: {
    maxInactiveAge: 120 * 1000,
    pagesBufferLength: 5,
  },
  // Headers para evitar cache problemático en desarrollo
  async headers() {
    if (process.env.NODE_ENV === 'development') {
      return [
        {
          source: '/:path*',
          headers: [
            { key: 'Cache-Control', value: 'no-store, must-revalidate' },
          ],
        },
      ]
    }
    return []
  },
}

module.exports = nextConfig
