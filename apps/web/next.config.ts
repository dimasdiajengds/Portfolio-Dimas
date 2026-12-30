import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Enable standalone output in Docker/Linux builds while keeping local Windows builds symlink-free
  output: process.env.NEXT_OUTPUT === 'standalone' ? 'standalone' : undefined,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
