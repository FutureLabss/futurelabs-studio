/** @type {import('next').NextConfig} */

// Security headers live in public/_headers (static export, served by Cloudflare).
const securityHeaders = [
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on'
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload'
  },
  {
    key: 'X-XSS-Protection',
    value: '1; mode=block'
  },
  {
    key: 'Referrer-Policy',
    value: 'origin-when-cross-origin'
  }
]

const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['res.cloudinary.com'],
    unoptimized: true,
  },
  webpack: true,
  webpack: (config) => {
    config.resolve.fallback = {fs: false}
    return config
  },
}

module.exports = nextConfig
