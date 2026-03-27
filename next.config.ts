import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_MAIN_SITE_URL: process.env.MAIN_SITE_URL || 'http://localhost:3000',
  },
};

export default nextConfig;
