/** @type {import('next').NextConfig} */
import { type NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      {
        source: '/products/spine_xr_scoliosis/docs/user_manual.pdf',
        destination:
          'https://storage.yandexcloud.net/ru6-prolight-site-files/products/spine-xr-scoliosis/user_manual.pdf',
      },
      {
        source:
          '/products/spine_xr_scoliosis/docs/integration_and_installation_manual.pdf',
        destination:
          'https://storage.yandexcloud.net/ru6-prolight-site-files/products/spine-xr-scoliosis/integration_and_installation_manual.pdf',
      },
    ];
  },
};

export default nextConfig;
