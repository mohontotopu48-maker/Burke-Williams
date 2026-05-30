import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Vercel handles builds natively — no need for standalone output
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // Allow all image domains for flexibility
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  reactStrictMode: false,
};

export default nextConfig;
