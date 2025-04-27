/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: isProd ? '/opensemi-next': '',
  assetPrefix: isProd ? '/opensemi-next/' : '',
};

export default nextConfig;
