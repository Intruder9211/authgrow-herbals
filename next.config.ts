import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 640, 768, 1024, 1280, 1440, 1920],
    imageSizes: [160, 320, 480, 640],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.storage.*.aws.neon.tech",
      },
      {
        protocol: "https",
        hostname: "5.imimg.com",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
