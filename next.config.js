// yukai.tw is a links page living in public/tw/. Its root is rewritten to that
// static file; every other path redirects to the same path on yukai.dev so the
// blog never shows up under two domains.
const LINKS_HOST = [{ type: 'host', value: 'yukai.tw' }]

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    inlineCss: true,
    optimizePackageImports: ['@primer/octicons-react'],
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', has: LINKS_HOST, destination: '/tw/index.html' },
      ],
    }
  },
  async redirects() {
    return [
      {
        source: '/:path((?!tw/|favicon\\.ico$).+)',
        has: LINKS_HOST,
        destination: 'https://yukai.dev/:path',
        permanent: true,
      },
      {
        source: '/en',
        destination: '/',
        permanent: true,
      },
      {
        source: '/en/:path*',
        destination: '/:path*',
        permanent: true,
      },
    ]
  },
  images: {
    // Optimized via Netlify Image CDN (requires remotePatterns below).
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'hackmd.io',
      },
      {
        protocol: 'https',
        hostname: 'i.imgur.com',
      },
      {
        protocol: 'https',
        hostname: 'rawcdn.githack.com',
      },
    ],
  },
}

module.exports = nextConfig
