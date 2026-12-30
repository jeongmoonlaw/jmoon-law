/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  async rewrites() {
    return [{ source: '/calculator', destination: '/calculator.html' }]
  },
}

module.exports = nextConfig
