/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'mbukyorzigbsrnllesbs.supabase.co',
      },
    ],
    formats: ['image/webp'],
  },
  async rewrites() {
    return [
      // Proxy Supabase requests through Vercel to bypass ISP DNS issues
      {
        source: '/supabase-proxy/:path*',
        destination: 'https://mbukyorzigbsrnllesbs.supabase.co/:path*',
      },
      {
        source: '/',
        destination: '/admin',
      },
    ]
  },
  async headers() {
    return [
      {
        // Security headers for all routes
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https://*.supabase.co; frame-ancestors 'none';",
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig
