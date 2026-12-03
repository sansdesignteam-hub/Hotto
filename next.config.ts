import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // AVIF dulu (paling kecil), WebP sebagai cadangan.
    formats: ["image/avif", "image/webp"],
    // 90 khusus foto latar Feature (sumbernya kecil, jangan dikompres berat)
    qualities: [75, 90],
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
