/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: false,
  devIndicators: false,
  trailingSlash: true,
  experimental: {
    agentUpgrade: 'security',
  },
  compiler: {
    styledComponents: true,
  },
  images: { unoptimized: true },
};
