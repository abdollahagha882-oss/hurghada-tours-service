/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  i18n: {
    locales: ['en', 'de', 'pl', 'ro', 'cs'],
    defaultLocale: 'en',
  },
  images: {
    domains: ['localhost'],
  },
}

module.exports = nextConfig
