import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Add external domains here as needed, e.g.:
    // remotePatterns: [
    //   { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
    //   { protocol: 'https', hostname: 'avatars.githubusercontent.com' },
    // ],
  },
  experimental: {
    // optimizeCss: true,  // uncomment to enable CSS optimisation in production
  },
};

export default nextConfig;
