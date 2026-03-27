import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_MAIN_SITE_URL: process.env.MAIN_SITE_URL || 'https://boimage.qtq.cc.cd',
  },
};

export default nextConfig;
