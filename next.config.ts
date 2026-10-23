import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Kept deliberately small so Vercel stores few optimised variants:
    // one format, one quality, and only the widths the layouts actually use
    // (source photos are at most 1920px wide, so larger widths add nothing).
    formats: ["image/webp"],
    qualities: [90],
    deviceSizes: [640, 828, 1080, 1440, 1920],
    imageSizes: [64, 128, 256],
    minimumCacheTTL: 2678400, // 31 days
  },
  // Old WordPress URLs land on the matching part of the new site.
  async redirects() {
    return [
      { source: "/aboutus", destination: "/#about", permanent: true },
      { source: "/spiritual-guidance-and-healing", destination: "/#healing", permanent: true },
      { source: "/program", destination: "/#programs", permanent: true },
      { source: "/program/:slug*", destination: "/#programs", permanent: true },
      { source: "/schedule-00", destination: "/#programs", permanent: true },
      { source: "/registration-form", destination: "/register", permanent: true },
    ];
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
